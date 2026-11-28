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

  it('sem vestígio de Blue, Laser ou Fiber', () => {
    expect(html).not.toMatch(/blue|laser|fiber/i);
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

  it('seções da home: rodapé alinhado no topo, telefone com área de toque, duas telas no celular', () => {
    expect(html).toMatch(/<footer class="closing[^"]*"[^>]*><div class="wrap closing-grid"[^>]*><div class="grid12 items-start/);
    expect(html).toMatch(/class="link inline-flex min-h-11 items-center font-display text-lg font-bold text-ink"/);
    expect(html).toMatch(/<section id="diferenciais"[^>]*style="--hm: 2"/);
    expect(html).toMatch(/<section id="contato"[^>]*style="--hm: 2"/);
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

  it('ficha com desenho marcado (quando não há segunda foto) e comparação com foto de cada linha', () => {
    for (const slug of ['force-x', 'x-5-0-duo']) {
      const marks = machine(slug).match(/class="drawing-mark"[^>]*title="([^"]+)"/g) ?? [];
      expect(marks).toHaveLength(4);
    }
    expect(machine('cmrouter-x')).not.toContain('drawing-mark');
    for (const slug of ['cmrouter-x', 'force-x', 'x-5-0-duo']) {
      // três na tabela (tela larga) e três nos cartões (celular)
      expect(machine(slug).match(/class="cmp-img"/g) ?? []).toHaveLength(6);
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
});
