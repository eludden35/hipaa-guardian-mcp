import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { loadContent } from '../src/content.js';

const root = new URL('../', import.meta.url);
const readJson = (name: string) => JSON.parse(readFileSync(new URL(name, root), 'utf-8'));
const pkg = readJson('package.json');
const server = readJson('server.json');

function checkRelease(tag: string) {
  return spawnSync(process.execPath, [fileURLToPath(new URL('scripts/check-release.mjs', root)), tag], { encoding: 'utf-8' });
}

describe('release metadata', () => {
  it('agrees between package.json and server.json', () => {
    const result = checkRelease(`v${pkg.version}`);
    assert.equal(result.status, 0, result.stderr);
  });

  it('rejects a tag that does not match the version', () => {
    const result = checkRelease('v0.0.0-not-this');
    assert.equal(result.status, 1);
    assert.match(result.stderr, /tag is v0\.0\.0-not-this/);
  });

  it('keeps the registry description within its 100-character limit', () => {
    assert.ok(server.description.length <= 100, `${server.description.length} characters`);
  });

  it('ships the built server and the content', () => {
    assert.deepEqual(pkg.bin, { 'hipaa-guardian-mcp': 'dist/index.js' });
    for (const entry of ['dist', 'content']) assert.ok(pkg.files.includes(entry), entry);
  });

  it('states the right number of topics in the README', () => {
    const readme = readFileSync(new URL('README.md', root), 'utf-8');
    const stated = readme.match(/show (\d+) topics/);
    assert.equal(Number(stated?.[1]), loadContent().length);
  });
});
