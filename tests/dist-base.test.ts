import { describe, expect, it } from 'vitest';
import { readDist } from './helpers';

// build com BASE_PATH=/cmEquipamentos e SITE_URL do GitHub Pages, em dist-base (ver pnpm test:dist:base)
const BASE = 'https://igorgmnzmonte.github.io/cmEquipamentos/';
const pages = [
  'index.html',
  'fresas/index.html',
  ...['cmrouter-x', 'force-x', 'x-5-0-duo'].map((s) => `maquinas/${s}/index.html`),
];
const read = (p: string) => readDist(p, 'dist-base');

function urls(node: unknown, key = ''): string[] {
  if (Array.isArray(node)) return node.flatMap((n) => urls(n, key));
  if (node && typeof node === 'object') return Object.entries(node).flatMap(([k, v]) => urls(v, k));
  return ['url', 'item', 'image', '@id', 'logo'].includes(key) && typeof node === 'string' ? [node] : [];
}

describe.each(pages)('com subpasta: %s', (page) => {
  const html = read(page);

  it('canonical e JSON-LD começam na URL base', () => {
    expect(html.match(/<link rel="canonical" href="([^"]+)"/)![1]).toMatch(new RegExp(`^${BASE}`));
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]!));
    const all = blocks.flatMap((b) => urls(b));
    expect(all.length).toBeGreaterThan(0);
    for (const u of all) expect(u.startsWith(BASE), u).toBe(true);
  });

  it('nenhum href/src/srcset absoluto sai da subpasta', () => {
    for (const m of html.matchAll(/\s(href|src|srcset)="([^"]*)"/g)) {
      const parts = m[1] === 'srcset' ? m[2]!.split(',').map((x) => x.trim().split(/\s+/)[0]!) : [m[2]!];
      for (const v of parts) {
        if (v.startsWith('/') && !v.startsWith('//')) expect(v.startsWith('/cmEquipamentos/'), `${m[1]}=${v}`).toBe(true);
      }
    }
  });
});
