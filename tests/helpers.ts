import { readFileSync } from 'node:fs';

export function readDist(page = 'index.html'): string {
  return readFileSync(new URL(`../dist/${page}`, import.meta.url), 'utf8');
}
