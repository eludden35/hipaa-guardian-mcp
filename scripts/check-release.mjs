// Fails unless the given tag, package.json and server.json all name the same version.
// Usage: node scripts/check-release.mjs v3.0.0
import { readFileSync } from 'node:fs';

const read = (name) => JSON.parse(readFileSync(new URL(`../${name}`, import.meta.url), 'utf-8'));

export function releaseProblems(tag, pkg, server) {
  const problems = [];
  const expected = `v${pkg.version}`;
  if (tag !== expected) problems.push(`tag is ${tag} but package.json is at ${pkg.version} (expected tag ${expected})`);
  if (server.version !== pkg.version) problems.push(`server.json version is ${server.version}, not ${pkg.version}`);
  if (server.name !== pkg.mcpName) problems.push(`server.json name ${server.name} does not match mcpName ${pkg.mcpName}`);
  for (const entry of server.packages ?? []) {
    if (entry.identifier !== pkg.name) problems.push(`server.json package is ${entry.identifier}, not ${pkg.name}`);
    if (entry.version !== pkg.version) problems.push(`server.json package version is ${entry.version}, not ${pkg.version}`);
  }
  return problems;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const tag = process.argv[2];
  if (!tag) {
    console.error('Usage: node scripts/check-release.mjs <tag>');
    process.exit(2);
  }
  const problems = releaseProblems(tag, read('package.json'), read('server.json'));
  for (const problem of problems) console.error(problem);
  if (problems.length > 0) process.exit(1);
  console.error(`${tag} matches package.json and server.json`);
}
