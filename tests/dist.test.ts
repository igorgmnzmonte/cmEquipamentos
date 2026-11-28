import { describe, expect, it } from 'vitest';
import { readDist } from './helpers';

const html = readDist();

describe('página gerada', () => {
  it('layout base em pt-BR com título', () => {
    expect(html).toMatch(/<html[^>]*lang="pt-BR"/);
    expect(html).toContain('<title>CM Equipamentos');
  });

  it('cabeçalho, hero e WhatsApp', () => {
    expect(html).toContain('Pioneira na fabricação de router CNC no Nordeste.');
    expect(html).toContain('href="https://wa.me/5583998012706?text=');
    expect(html).toMatch(/aria-label="Falar no WhatsApp"/);
    for (const id of ['linhas', 'diferenciais', 'como-funciona', 'contato']) {
      expect(html).toContain(`href="#${id}"`);
    }
    expect(html).not.toMatch(/maior do Nordeste/i);
  });
});
