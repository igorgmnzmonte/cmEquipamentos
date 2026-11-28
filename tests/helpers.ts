import { readFileSync } from 'node:fs';

export function readDist(): string {
  return readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
}
