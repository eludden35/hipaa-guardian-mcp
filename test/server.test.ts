import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import type { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { NOTICE, type Topic } from '../src/content.js';
import { topicUri } from '../src/server.js';
import { connect, textOf } from './helpers.js';

describe('server', () => {
  let client: Client;
  let topics: Topic[];

  before(async () => {
    ({ client, topics } = await connect());
  });
  after(() => client.close());

  it('gives the client instructions', () => {
    assert.match(client.getInstructions() ?? '', /not legal advice/);
  });

  it('lists three described, read-only tools with flat inputs', async () => {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((tool) => tool.name).sort(), ['get_guidance', 'list_topics', 'search_guidance']);
    for (const tool of tools) {
      assert.ok(tool.description && tool.description.length > 20, `${tool.name} has a description`);
      assert.equal(tool.annotations?.readOnlyHint, true, `${tool.name} is read-only`);
      assert.equal(tool.inputSchema.type, 'object');
    }
    const getGuidance = tools.find((tool) => tool.name === 'get_guidance');
    assert.deepEqual(Object.keys(getGuidance?.inputSchema.properties ?? {}), ['topic']);
  });

  it('list_topics names every topic', async () => {
    const listing = textOf(await client.callTool({ name: 'list_topics', arguments: {} }));
    for (const topic of topics) assert.ok(listing.includes(`\`${topic.id}\``), topic.id);
  });

  it('get_guidance returns every topic with its sources, review status and notice', async () => {
    for (const topic of topics) {
      const result = await client.callTool({ name: 'get_guidance', arguments: { topic: topic.id } });
      assert.notEqual(result.isError, true, topic.id);
      const body = textOf(result);
      assert.ok(body.startsWith('# '), `${topic.id} starts with a heading`);
      assert.ok(body.includes('Sources:'), `${topic.id} lists sources`);
      assert.match(body, /Last checked against the sources above: \d{4}-\d{2}-\d{2}/);
      assert.ok(body.endsWith(NOTICE), `${topic.id} ends with the notice`);
    }
  });

  it('get_guidance rejects an unknown topic', async () => {
    const result = await client.callTool({ name: 'get_guidance', arguments: { topic: 'no-such-topic' } });
    assert.equal(result.isError, true);
  });

  it('search_guidance finds the relevant section and says where it came from', async () => {
    const body = textOf(
      await client.callTool({ name: 'search_guidance', arguments: { query: 'push notification lock screen' } }),
    );
    assert.ok(body.includes('`mobile-and-wearables`'));
    assert.ok(body.includes('Notifications, email and SMS'));
    assert.ok(body.endsWith(NOTICE));
  });

  it('search_guidance reaches the newer topics', async () => {
    const cases: [string, string][] = [
      ['prompt injection agent tools', 'ai-and-llm'],
      ['synthetic data staging snapshot', 'test-data-and-environments'],
      ['advertising pixel session replay', 'third-party-sdks-and-tracking'],
      ['15 calendar days access request', 'patient-access'],
    ];
    for (const [query, id] of cases) {
      const body = textOf(await client.callTool({ name: 'search_guidance', arguments: { query, limit: 3 } }));
      assert.ok(body.includes(`\`${id}\``), `"${query}" should find ${id}`);
    }
  });

  it('search_guidance honours the limit', async () => {
    const body = textOf(
      await client.callTool({ name: 'search_guidance', arguments: { query: 'encryption', limit: 2 } }),
    );
    assert.equal(body.match(/^### From /gm)?.length, 2);
  });

  it('search_guidance reports no matches without failing', async () => {
    const result = await client.callTool({ name: 'search_guidance', arguments: { query: 'zzzzqqqq' } });
    assert.notEqual(result.isError, true);
    assert.match(textOf(result), /No sections matched/);
  });

  it('exposes every topic as a Markdown resource', async () => {
    const { resources } = await client.listResources();
    assert.deepEqual(resources.map((resource) => resource.uri).sort(), topics.map((topic) => topicUri(topic.id)).sort());
    for (const resource of resources) {
      assert.equal(resource.mimeType, 'text/markdown');
      const { contents } = await client.readResource({ uri: resource.uri });
      const [first] = contents;
      assert.ok(first && 'text' in first && typeof first.text === 'string' && first.text.endsWith(NOTICE), resource.uri);
    }
  });

  it('offers three prompts that embed their guidance', async () => {
    const { prompts } = await client.listPrompts();
    assert.deepEqual(
      prompts.map((prompt) => prompt.name).sort(),
      ['breach_response_walkthrough', 'hipaa_applicability_check', 'hipaa_code_review'],
    );
    for (const prompt of prompts) assert.ok(prompt.description, `${prompt.name} has a description`);

    const cases: [string, Record<string, string>, RegExp][] = [
      ['hipaa_applicability_check', { appDescription: 'A scheduling app for dental offices' }, /dental offices[\s\S]*## The test/],
      ['hipaa_code_review', {}, /does not verify the code[\s\S]*Secure SDLC Checklist/],
      ['hipaa_code_review', { focus: 'the export endpoint' }, /Concentrate on: the export endpoint/],
      ['breach_response_walkthrough', {}, /Breach Response Checklist/],
    ];
    for (const [name, args, expected] of cases) {
      const { messages } = await client.getPrompt({ name, arguments: args });
      const [message] = messages;
      assert.equal(message?.role, 'user');
      assert.ok(message.content.type === 'text');
      assert.match(message.content.text, expected, name);
    }
  });

  it('never claims to confirm compliance', async () => {
    const { tools } = await client.listTools();
    assert.ok(!tools.some((tool) => /confirm/i.test(tool.name)));
  });
});
