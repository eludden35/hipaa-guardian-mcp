import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ENTRY = fileURLToPath(new URL('../dist/index.js', import.meta.url));

interface RunResult {
  stdout: string;
  stderr: string;
  code: number | null;
}

/** Runs the built server from an unrelated directory, feeds it requests, and collects its output. */
function run(requests: { id?: number; [key: string]: unknown }[]): Promise<RunResult> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [ENTRY], { cwd: tmpdir(), stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`server did not exit; stderr so far: ${stderr}`));
    }, 15_000);

    child.stdout.on('data', (chunk) => (stdout += chunk));
    child.stderr.on('data', (chunk) => (stderr += chunk));
    child.on('error', reject);
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ stdout, stderr, code });
    });

    // Closing stdin once the last response arrives lets the server exit on its own.
    const lastId = Math.max(...requests.map((request) => request.id ?? 0));
    child.stdout.on('data', () => {
      if (stdout.includes(`"id":${lastId}`)) child.stdin.end();
    });
    for (const request of requests) child.stdin.write(`${JSON.stringify(request)}\n`);
  });
}

describe('built server over stdio', () => {
  it('starts from any directory and writes only JSON-RPC to stdout', async () => {
    const { stdout, stderr, code } = await run([
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'process-test', version: '0' } },
      },
      { jsonrpc: '2.0', method: 'notifications/initialized' },
      { jsonrpc: '2.0', id: 2, method: 'tools/list' },
      { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_guidance', arguments: { topic: 'applicability' } } },
    ]);

    assert.equal(code, 0, stderr);
    assert.match(stderr, /ready/);

    const lines = stdout.split('\n').filter((line) => line !== '');
    const messages = lines.map((line) => {
      let message: { jsonrpc?: string; id?: number; result?: any; error?: unknown };
      try {
        message = JSON.parse(line);
      } catch {
        assert.fail(`stdout line is not JSON: ${line.slice(0, 80)}`);
      }
      assert.equal(message.jsonrpc, '2.0');
      return message;
    });

    assert.deepEqual(messages.map((message) => message.id), [1, 2, 3]);
    for (const message of messages) assert.equal(message.error, undefined);

    const [initialize, list, call] = messages;
    assert.equal(initialize?.result.serverInfo.name, 'hipaa-guardian-mcp');
    assert.match(initialize?.result.serverInfo.version, /^\d+\.\d+\.\d+/);
    assert.equal(list?.result.tools.length, 3);
    assert.match(call?.result.content[0].text, /^# Do I Need to Be HIPAA Compliant\?/);
  });
});
