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

  it('números, linhas, tamanhos e Laser/Fiber', () => {
    expect(html).toContain('id="linhas"');
    for (const n of ['CMRouter X', 'Force X', 'X 5.0 DUO', 'CMRouter Blue', 'Laser CO2', 'Fiber Split']) {
      expect(html).toContain(n);
    }
    expect(html).toContain('5000 × 1850 mm');
    expect(html).toContain('Pronta entrega');
    expect(html).toContain(
      encodeURIComponent('Olá! Vim pelo site e gostaria de um orçamento da CMRouter Force X.'),
    );
    expect(html).toMatch(/data-count="9"/);
    expect(html).not.toContain('is-placeholder');
  });

  it('diferenciais, depoimento e como funciona', () => {
    expect(html).toContain('id="diferenciais"');
    expect(html).toContain('id="como-funciona"');
    expect(html).toContain('Nova Print');
    expect(html).toContain('Treinamento operacional');
    expect((html.match(/data-step=/g) ?? []).length).toBe(4);
  });

  it('orçamento e rodapé', () => {
    expect(html).toContain('id="contato"');
    expect(html).toMatch(/<form[^>]*id="quote-form"/);
    expect(html).toMatch(/name="name"[^>]*required|required[^>]*name="name"/);
    expect(html).toContain('Av. Santa Isabel, 76');
    expect(html).toContain('(83) 99801-2706');
    expect(html).toContain('instagram.com/cm.equipamentos');
    expect(html).toContain('CMRouter Blue 1.0');
    expect(html).not.toContain('@cmequipamentos.com.br');
  });

  it('SEO e favicon', () => {
    expect(html).toMatch(/<meta name="description" content="[^"]{80,160}"/);
    expect(html).toContain('property="og:image"');
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]!);
    expect(ld['@type']).toBe('LocalBusiness');
    expect(ld.address.addressLocality).toBe('Cabedelo');
    expect(ld.telephone).toBe('+55 83 99801-2706');
    expect(html).toContain('rel="icon"');
  });

  it('anos e © recalculados no navegador', () => {
    expect(html).toMatch(/data-stat="years"[^>]*>|data-founded="2017"/);
    expect(html).toMatch(/<span[^>]*data-founded="2017"[^>]*data-count=/);
    expect(html).toMatch(/data-current-year/);
  });
});
