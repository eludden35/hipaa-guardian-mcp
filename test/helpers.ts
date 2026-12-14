import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { loadContent, type Topic } from '../src/content.js';
import { createServer } from '../src/server.js';

/** Connects a client to a fresh server over an in-memory transport. */
export async function connect(): Promise<{ client: Client; topics: Topic[] }> {
  const topics = loadContent();
  const server = createServer(topics, '0.0.0-test');
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: 'test-client', version: '0.0.0' });
  await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
  return { client, topics };
}

/** The text of a tool result, failing if the result is not a single text block. */
export function textOf(result: unknown): string {
  const { content } = result as { content: { type: string; text?: string }[] };
  const [block] = content;
  if (content.length !== 1 || block?.type !== 'text' || typeof block.text !== 'string') {
    throw new Error(`expected one text block, got ${JSON.stringify(content)}`);
  }
  return block.text;
}
