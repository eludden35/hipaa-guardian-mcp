import { readFileSync } from 'node:fs';

/** The package version, read from package.json so it is defined in one place. */
export function readVersion(): string {
  const raw = readFileSync(new URL('../package.json', import.meta.url), 'utf-8');
  const { version } = JSON.parse(raw) as { version?: unknown };
  if (typeof version !== 'string') {
    throw new Error('package.json has no version');
  }
  return version;
}
