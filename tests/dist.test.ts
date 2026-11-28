import { describe, expect, it } from 'vitest';
import { readDist } from './helpers';

const html = readDist();

describe('página gerada', () => {
  it('layout base em pt-BR com título', () => {
    expect(html).toMatch(/<html[^>]*lang="pt-BR"/);
    expect(html).toContain('<title>CM Equipamentos');
  });
});
