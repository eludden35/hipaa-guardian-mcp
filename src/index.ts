#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { loadContent } from './content.js';
import { createServer } from './server.js';
import { readVersion } from './version.js';

// stdout carries the JSON-RPC stream, so every log line goes to stderr.
try {
  const topics = loadContent();
  const version = readVersion();
  await createServer(topics, version).connect(new StdioServerTransport());
  console.error(`hipaa-guardian-mcp ${version} ready (${topics.length} topics)`);
} catch (error) {
  console.error(`hipaa-guardian-mcp failed to start: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
