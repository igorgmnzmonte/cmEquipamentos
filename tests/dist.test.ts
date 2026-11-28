import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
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

  it('números, linhas e tamanhos', () => {
    expect(html).toContain('id="linhas"');
    for (const n of ['CMRouter X', 'Force X', 'X 5.0 DUO']) {
      expect(html).toContain(n);
    }
    expect(html).toContain('5000 × 1850 mm');
    expect(html).toContain(
      encodeURIComponent('Olá! Vim pelo site e gostaria de um orçamento da CMRouter Force X.'),
    );
    expect(html).toMatch(/data-founded="2017" data-stat="years"/);
    // a regra CSS pode vir embutida na página; o que não pode é um elemento marcado como exemplo
    expect(html).not.toMatch(/class="[^"]*is-placeholder/);
  });

  it('navegação para fresas e páginas das máquinas', () => {
    expect(html).toContain('href="/fresas/"');
    for (const s of ['cmrouter-x', 'force-x', 'x-5-0-duo']) expect(html).toContain(`href="/maquinas/${s}/"`);
  });

  it('home com fichas técnicas e destaque de fresas', () => {
    expect(html).toContain('id="fresas"');
    expect(html).toContain('Ver ficha técnica');
    expect(html).toContain('Ver todas as fresas');
  });

  it('sem vestígio de Blue, Laser ou Fiber em nenhuma página', () => {
    for (const page of ['index.html', 'fresas/index.html', ...['cmrouter-x', 'force-x', 'x-5-0-duo'].map((s) => `maquinas/${s}/index.html`)]) {
      expect(readDist(page), page).not.toMatch(/blue|laser|fiber/i);
    }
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
    expect(html).toMatch(/data-founded="2017"/);
    expect(html).toMatch(/data-current-year/);
  });
});

describe('SEO do negócio', () => {
  const business = (page: string) => {
    const blocks = [...readDist(page).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]!));
    return blocks.find((b) => b['@type'] === 'LocalBusiness');
  };

  it('descrição do LocalBusiness é fixa, não a da página', () => {
    const home = business('index.html').description;
    expect(home).toContain('Fabricante de router CNC e fresas em Cabedelo-PB');
    const force = business('maquinas/force-x/index.html').description;
    expect(force).toBe(home);
    expect(force).not.toContain('Easy Servo');
  });
});

describe('teaser de fresas na home', () => {
  it('cada cartão leva ao seu tipo na página de fresas', () => {
    const ids = [...html.matchAll(/class="ft-card"/g)];
    expect(ids).toHaveLength(4);
    const links = [...html.matchAll(/<a href="\/fresas\/#([a-z0-9-]+)" class="ft-card"/g)].map((m) => m[1]!);
    expect(links).toHaveLength(4);
    const fresas = readDist('fresas/index.html');
    for (const id of links) expect(fresas).toContain(`<article id="${id}"`);
  });
});

describe('páginas de máquina', () => {
  it('ficha técnica, comparação, formulário e JSON-LD', () => {
    const p = readDist('maquinas/force-x/index.html');
    expect(p).toContain('<h1');
    expect(p).toContain('CMRouter Force X');
    expect(p).toContain('Easy Servo 120 kg');
    expect(p).toMatch(/<option[^>]*value="CMRouter Force X"[^>]*selected/);
    expect(p).toContain('"@type":"Product"');
    expect(p).toContain('"@type":"BreadcrumbList"');
    expect(p).toContain('href="/#diferenciais"');
    expect(readDist('maquinas/cmrouter-x/index.html')).toContain('5000 × 1850 mm');
    expect(readDist('maquinas/x-5-0-duo/index.html')).toContain('2 × 3 CV');
  });

  it('o formulário de cada página já vem com o modelo da página', () => {
    const pages = { 'cmrouter-x': 'CMRouter X', 'force-x': 'CMRouter Force X', 'x-5-0-duo': 'CMRouter X 5.0 DUO' };
    for (const [slug, name] of Object.entries(pages)) {
      const selected = [...readDist(`maquinas/${slug}/index.html`).matchAll(/<option[^>]*selected[^>]*>/g)];
      expect(selected).toHaveLength(1);
      expect(selected[0]![0]).toContain(`value="${name}"`);
    }
  });
});

describe('ajustes da verificação de layout e do gate', () => {
  const machine = (slug: string) => readDist(`maquinas/${slug}/index.html`);

  it('o Tab não rola devagar: sem scroll-behavior: smooth no CSS', () => {
    const dir = new URL('../dist/_astro/', import.meta.url);
    const css = readdirSync(dir)
      .filter((f) => f.endsWith('.css'))
      .map((f) => readFileSync(new URL(f, dir), 'utf8'))
      .join('');
    expect(css).not.toMatch(/scroll-behavior:\s*smooth/);
  });

  it('seções da home: rodapé alinhado no topo, telefone com área de toque', () => {
    expect(html).toMatch(/<footer class="closing[^"]*"[^>]*><div class="wrap closing-grid"[^>]*><div class="grid12 items-start/);
    expect(html).toMatch(/class="link inline-flex min-h-11 items-center font-display text-lg font-bold text-ink"/);
    // o texto das fresas começa na linha da esquerda, embaixo do título
    expect(html).not.toMatch(/justify-between[^>]*>\s*<h2 id="fresas-h"/);
  });

  it('logo do cabeçalho e do rodapé com versões 1.5x e 2x (telas de alta densidade)', () => {
    for (const cls of ['size-9', 'size-14']) {
      const img = html.match(new RegExp(`<img[^>]*class="${cls}"[^>]*>`))?.[0] ?? '';
      expect(img).toMatch(/srcset="[^"]* 1\.5x, [^"]* 2x"/);
    }
  });

  it('páginas de máquina: só o .wrap dentro do topo e do bloco escuro, colunas no topo', () => {
    for (const slug of ['cmrouter-x', 'force-x', 'x-5-0-duo']) {
      const p = machine(slug);
      expect(p).toMatch(/<section class="hero machine-hero[^>]*><div class="wrap"/);
      expect(p).toMatch(/class="hero-text grid12[^"]*items-start/);
      expect(p).toMatch(/<section class="included[^>]*><div class="wrap/);
      expect(p).not.toMatch(/mh-ground|inc-ground/);
    }
  });

  it('ficha sem esquema genérico e comparação só em texto, sem fotos', () => {
    for (const slug of ['cmrouter-x', 'force-x', 'x-5-0-duo']) {
      // a ficha não inventa desenho da máquina: só a lista com ícones (e a foto real, na linha X)
      expect(machine(slug)).not.toMatch(/drawing-mark|Esquema de frente/);
      expect(machine(slug)).not.toMatch(/style="--hm: 2"/);
    }
    for (const slug of ['cmrouter-x', 'force-x', 'x-5-0-duo']) {
      // a comparação é uma tabela de texto (e cartões no celular), sem fotos
      expect(machine(slug)).not.toMatch(/cmp-img|cmp-photo/);
      expect(machine(slug)).toContain('id="comparar-h"');
    }
  });
});

describe('página de fresas', () => {
  it('8 cartões visíveis, filtro, WhatsApp por tipo e JSON-LD', () => {
    const f = readDist('fresas/index.html');
    expect((f.match(/<article[^>]*data-materiais=/g) ?? []).length).toBe(8);
    expect(f).not.toMatch(/<article[^>]*data-materiais=[^>]*hidden/);
    expect(f).toContain(encodeURIComponent('Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa Compressão.'));
    expect(f).toContain('aria-pressed="true"');
    expect(f).toContain('"@type":"ItemList"');
  });

  it('sem JS o filtro fica escondido e aponta para a lista', () => {
    const f = readDist('fresas/index.html');
    expect(f).toMatch(/<div role="group"[^>]*\bhidden\b/);
    expect(f).toMatch(/aria-controls="fresas-lista"/);
  });
});
