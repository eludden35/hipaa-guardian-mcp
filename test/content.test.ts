import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, it } from 'node:test';
import {
  ContentError,
  DEFAULT_CONTENT_DIR,
  loadContent,
  searchSections,
  splitSections,
} from '../src/content.js';

const MAX_REVIEW_AGE_DAYS = 365;

function tempContentDir(files: Record<string, string>): URL {
  const dir = mkdtempSync(join(tmpdir(), 'hipaa-content-'));
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
  return pathToFileURL(`${dir}/`);
}

const manifest = (topics: unknown[]) => JSON.stringify({ topics });
const validTopic = { id: 'a', title: 'A', summary: 'About a.', lastReviewed: null, sources: [{ label: 'A source' }] };

describe('content', () => {
  const topics = loadContent();

  it('has a topic file for every manifest entry and no orphans', () => {
    const files = readdirSync(DEFAULT_CONTENT_DIR)
      .filter((name) => name.endsWith('.md'))
      .map((name) => name.slice(0, -'.md'.length))
      .sort();
    assert.deepEqual(files, topics.map((topic) => topic.id).sort());
  });

  it('is documented topic by topic in the README', () => {
    const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf-8');
    for (const topic of topics) assert.ok(readme.includes(`| \`${topic.id}\` |`), `README is missing ${topic.id}`);
  });

  it('starts every topic with a top-level heading', () => {
    for (const topic of topics) assert.match(topic.body, /^# \S/, topic.id);
  });

  it('has a review date for every topic', () => {
    const unreviewed = topics.filter((topic) => topic.lastReviewed === null).map((topic) => topic.id);
    assert.deepEqual(unreviewed, [], 'check a topic against its sources before adding it');
  });

  it('only refers to topics that exist', () => {
    const ids = new Set(topics.map((topic) => topic.id));
    for (const topic of topics) {
      for (const [, id] of topic.body.matchAll(/`([a-z0-9-]+)` topics?\b/g)) {
        assert.ok(id && ids.has(id), `${topic.id} refers to a missing topic: ${id}`);
      }
    }
  });

  it('has no review older than a year', () => {
    const now = Date.now();
    for (const topic of topics) {
      if (topic.lastReviewed === null) continue;
      const ageDays = (now - Date.parse(topic.lastReviewed)) / 86_400_000;
      assert.ok(ageDays >= 0, `${topic.id} has a review date in the future`);
      assert.ok(ageDays <= MAX_REVIEW_AGE_DAYS, `${topic.id} was last reviewed ${topic.lastReviewed}; review it again`);
    }
  });

  it('splits topics into sections that each have a body', () => {
    for (const topic of topics) {
      const sections = splitSections(topic);
      assert.ok(sections.length > 0, topic.id);
      for (const section of sections) assert.ok(section.text.length > section.heading.length, `${topic.id}: ${section.heading}`);
    }
  });

  it('ranks sections matching more query words first', () => {
    const [first] = searchSections(topics, 'automatic logoff', 3);
    assert.equal(first?.topicId, 'security-rule');
    assert.deepEqual(searchSections(topics, 'the of and', 3).length <= 3, true);
    assert.deepEqual(searchSections(topics, '??', 3), []);
  });
});

describe('content loading failures', () => {
  const expectError = (dir: URL, pattern: RegExp) =>
    assert.throws(() => loadContent(dir), (error) => error instanceof ContentError && pattern.test(error.message));

  it('reports a missing manifest', () => {
    expectError(tempContentDir({}), /Could not read the topic manifest/);
  });

  it('reports invalid JSON', () => {
    expectError(tempContentDir({ 'topics.json': '{' }), /not valid JSON/);
  });

  it('reports a manifest that breaks the schema', () => {
    const noSources = { ...validTopic, sources: [] };
    expectError(tempContentDir({ 'topics.json': manifest([noSources]) }), /topics\.json is invalid/);
    const badDate = { ...validTopic, lastReviewed: 'last week' };
    expectError(tempContentDir({ 'topics.json': manifest([badDate]) }), /topics\.json is invalid/);
  });

  it('reports a duplicate id', () => {
    expectError(tempContentDir({ 'topics.json': manifest([validTopic, validTopic]), 'a.md': '# A' }), /more than once/);
  });

  it('reports a missing or empty topic file', () => {
    expectError(tempContentDir({ 'topics.json': manifest([validTopic]) }), /Could not read topic "a"/);
    expectError(tempContentDir({ 'topics.json': manifest([validTopic]), 'a.md': '  \n' }), /a\.md is empty/);
  });
});
