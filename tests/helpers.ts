import { readFileSync } from 'node:fs';

export function readDist(page = 'index.html', dir = 'dist'): string {
  return readFileSync(new URL(`../${dir}/${page}`, import.meta.url), 'utf8');
}
