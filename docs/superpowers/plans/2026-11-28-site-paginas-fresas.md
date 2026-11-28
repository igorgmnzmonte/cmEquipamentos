# Site v2 (páginas por máquina e fresas) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar a landing da CM num site multipágina (Início, 3 páginas de máquina, Fresas), sem Blue/Laser/Fiber, com catálogo de fresas filtrável.

**Architecture:** Astro estático. Os dados ficam em `src/data/*.ts`. As rotas de máquina são geradas por `src/pages/maquinas/[slug].astro` com `getStaticPaths`, e a de fresas é `src/pages/fresas.astro`. Os links internos passam por `href()` para respeitar `BASE_PATH` (GitHub Pages). Os testes do build leem cada página em `dist/`.

**Tech Stack:** Astro 7, Tailwind v4, Vitest, pnpm, camada de movimento do kit tasteskill em `public/assets`.

**Spec:** `docs/superpowers/specs/2026-11-28-site-paginas-fresas-design.md`

## Global Constraints

- pnpm; `pt-BR`; WhatsApp `5583998012706`; endereço Av. Santa Isabel, 76, Cabedelo-PB.
- Nada inventado: sem medidas ou preços de fresa, sem número novo. Campo sem dado não aparece.
- Seções com `min-height` (nunca `height` fixa) e nada cortado de 320×568 a 1920×1080.
- Todo link interno e todo arquivo de `public/` passam por `href()`/`asset()`; nenhum `href="/..."` literal.
- Nenhum vestígio de "Blue", "Laser", "Fiber" no build.
- Mensagem de fresa: `Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa <nome>.`
- Identidade atual: tokens de `global.css`, Archivo + Inter, diagonal do logo como elemento gráfico.

## Review Focus

- **Sem JS:** todos os cartões de fresa ficam visíveis (nenhum `hidden` no HTML gerado) → teste no build, Task 4.
- **Âncoras da home a partir de páginas internas:** "Diferenciais" e "Como funciona" apontam para `/#diferenciais` e `/#como-funciona` → teste no build, Task 2.
- **Subpasta do Pages:** com `BASE_PATH=/cmEquipamentos`, nenhum link interno ou asset sem o prefixo → verificação na Task 6.
- **Filtro "Todos":** voltar a "Todos" mostra todos os tipos de novo e o contador se atualiza → verificação no navegador, Task 4.
- **Formulário numa página de máquina:** o modelo da página já vem selecionado → teste no build, Task 3.

---

### Task 1: Dados, remoções e helpers

**Files:**
- Modify: `src/data/products.ts`, `src/lib/base-path.ts`, `src/lib/whatsapp.ts`, `src/data/content.ts`, `src/pages/index.astro`, `tests/dist.test.ts`, `tests/helpers.ts`
- Create: `src/data/fresas.ts`, `tests/unit/fresas.test.ts`, `tests/unit/products.test.ts`
- Delete: `src/components/Machines.astro`, `src/assets/RouterBlue.png`, `src/assets/laser.png`, `src/assets/fiber.png`

**Interfaces:**
- Produces:
  - `Product` ganha `slug: string` e `applications: string[]`; `machines` e a Blue saem.
  - `featuredRouters` passa a ter 3 itens, com slugs `cmrouter-x`, `force-x` e `x-5-0-duo`.
  - Aplicações:
    - X: `['Marcenaria', 'Comunicação visual']`
    - Force X: `['Marcenaria de alta produção']`
    - DUO: `['Corte e vinco de ACM', 'Comunicação visual']`
  - `allModels` = tamanhos da X (`CMRouter X 2.5/3.0/5.0`), `CMRouter Force X`, `CMRouter X 5.0 DUO` e `Fresas`.
  - `content.ts`: `included: { title: string; text: string }[]`, com 3 itens: Instalação na sua empresa, Treinamento do operador, Garantia de 1 ano.
  - `type Material = 'mdf' | 'madeira' | 'acm' | 'acrilico' | 'aluminio' | 'pvc'`.
  - `materiais: { id: Material; nome: string }[]`, com os rótulos: MDF e compensado, Madeira maciça, ACM, Acrílico, Alumínio, PVC e espumados.
  - `type Perfil = 'reta-1c' | 'reta-2c' | 'upcut' | 'downcut' | 'compressao' | 'v' | 'esferica' | 'rebaixo'`.
  - `type Fresa = { id: string; nome: string; paraQue: string; materiais: Material[]; perfil: Perfil; destaque: boolean }`.
  - `fresas: Fresa[]` com os 8 tipos do spec, mapeados assim:
    - reta-1c → acm, acrilico, aluminio, pvc
    - reta-2c → mdf, madeira, pvc
    - upcut → mdf, madeira
    - downcut → mdf, madeira
    - compressao → mdf, madeira
    - v → mdf, madeira, acm, acrilico, pvc
    - esferica → mdf, madeira, pvc
    - rebaixo → mdf, madeira
  - Destaques: compressao, reta-1c, v, esferica.
  - `fresasPorMaterial(lista: Fresa[], m: Material | null): Fresa[]`.
  - `fresaMessage(nome: string): string` (em `whatsapp.ts`).
  - `href(path: string): string` em `base-path.ts`, igual a `asset` (alias semântico para links).
  - `readDist(page = 'index.html'): string` em `tests/helpers.ts`.

- [ ] **Step 1: Write the failing tests**

```ts
// tests/unit/fresas.test.ts
expect(fresas).toHaveLength(8);
expect(new Set(fresas.map((f) => f.id)).size).toBe(8);
expect(fresasPorMaterial(fresas, null)).toHaveLength(8);
expect(fresasPorMaterial(fresas, 'aluminio').map((f) => f.perfil)).toEqual(['reta-1c']);
expect(fresasPorMaterial(fresas, 'acm').map((f) => f.perfil)).toEqual(['reta-1c', 'v']);
expect(fresas.filter((f) => f.destaque).map((f) => f.perfil).sort()).toEqual(['compressao', 'esferica', 'reta-1c', 'v']);
expect(fresaMessage('Compressão')).toBe('Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa Compressão.');
// tests/unit/products.test.ts
expect(featuredRouters.map((p) => p.slug)).toEqual(['cmrouter-x', 'force-x', 'x-5-0-duo']);
expect(allModels).not.toContain('CMRouter Blue 1.0');
expect(allModels).toContain('Fresas');
// tests/dist.test.ts (home)
for (const n of ['Blue', 'Laser', 'Fiber']) expect(html).not.toContain(n);
```

A ordem de `fresas` no arquivo é a mesma da tabela do spec.

Remova as asserções antigas do `dist.test.ts` que procuravam `CMRouter Blue`, `Laser CO2`, `Fiber Split`, `Pronta entrega` e `CMRouter Blue 1.0`.

- [ ] **Step 2:** Run `pnpm test` → FAIL (`fresas` inexistente).
- [ ] **Step 3:** Implemente os dados e os helpers; remova `Machines` da home e apague os arquivos listados.
- [ ] **Step 4:** Run `pnpm test && pnpm test:dist && pnpm check` → PASS, 0 errors.
- [ ] **Step 5: Commit** `feat: catálogo sem Blue/Laser/Fiber e dados de fresas`

### Task 2: Casca multipágina (SEO, navegação, breadcrumb)

**Files:**
- Modify: `src/components/Seo.astro`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `tests/dist.test.ts`
- Create: `src/components/Breadcrumb.astro`

**Interfaces:**
- Consumes: `href`, `featuredRouters`.
- Produces:
  - `BaseLayout` props `{ title: string; description: string; ld?: Record<string, unknown> }`. O padrão de `ld` é o `LocalBusiness` atual; uma página que passa `ld` imprime os dois JSON-LD.
  - `Breadcrumb` props `{ items: { label: string; path?: string }[] }`: o último item é a página atual, com `aria-current="page"`, e o componente gera JSON-LD `BreadcrumbList`.
  - Nav:
    - "Máquinas" abre um submenu de 3 links (`<details>`/botão com `aria-expanded`; no celular os itens ficam listados direto);
    - "Fresas" leva a `href('fresas/')`;
    - "Diferenciais" leva a `href('#diferenciais')` na home e a `href('/#diferenciais')` fora dela (idem "Como funciona");
    - "Contato" leva a `#contato`, que existe em toda página.
  - Rodapé: lista das 3 máquinas e o link de Fresas.

- [ ] **Step 1: Write the failing test** (`tests/dist.test.ts`, home):

```ts
expect(html).toContain('href="/fresas/"');
for (const s of ['cmrouter-x', 'force-x', 'x-5-0-duo']) expect(html).toContain(`href="/maquinas/${s}/"`);
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente. Em páginas internas, a home é detectada por `Astro.url.pathname === import.meta.env.BASE_URL` (ou com `/` no fim).
- [ ] **Step 4:** Run `pnpm test:dist && pnpm check` → PASS.
- [ ] **Step 5: Commit** `feat: navegação multipágina, breadcrumb e SEO por página`

### Task 3: Páginas de máquina

**Files:**
- Create: `src/pages/maquinas/[slug].astro`, `src/components/machine/MachineHero.astro`, `src/components/machine/SpecSheet.astro`, `src/components/machine/Included.astro`, `src/components/machine/Compare.astro`
- Modify: `src/components/QuoteSection.astro` (prop `model?: string`, que marca a opção como `selected`), `tests/dist.test.ts`

**Interfaces:**
- Consumes: `featuredRouters`, `included`, `Breadcrumb`, `BaseLayout` com `ld`, `QuoteSection`, `quoteMessage`, `waLink`, `asset`.
- Produces: `getStaticPaths()` gera uma rota por `slug`, com props `{ product: Product }`.

Ordem das seções na página:
1. `MachineHero`: breadcrumb, h1 = nome, `note`, descrição, ação "Solicitar orçamento" com `quoteMessage(nome)`, foto, fundo com a diagonal do logo.
2. `SpecSheet`: tabela grande das specs, mais as mesas se houver, mais as aplicações em lista.
3. `Included`: 3 itens.
4. `Compare`: tabela das 3 máquinas, colunas = máquinas, linhas = Controladora / Motor / Spindle / Deslocamento; a página atual é destacada e as outras levam à sua página.
5. `QuoteSection model={product.name}`.
6. Rodapé.

Imagens: X usa `linhaX` no topo e `RouterX` na `SpecSheet`; Force X usa `linhaForce` com `data-moment="picture-develops"`; DUO usa `Router5.0duo`.

JSON-LD da página: `Product` com `name`, `description`, `image` (URL absoluta da imagem otimizada via `getImage`), `brand` CM Equipamentos e `manufacturer`, sem `offers`.

- [ ] **Step 1: Write the failing test** (`readDist('maquinas/force-x/index.html')`):

```ts
expect(p).toContain('<h1');
expect(p).toContain('CMRouter Force X');
expect(p).toContain('Easy Servo 120 kg');
expect(p).toMatch(/<option[^>]*value="CMRouter Force X"[^>]*selected/);
expect(p).toContain('"@type":"Product"');
expect(p).toContain('"@type":"BreadcrumbList"');
expect(p).toContain('href="/#diferenciais"');
expect(readDist('maquinas/cmrouter-x/index.html')).toContain('5000 × 1850 mm');
expect(readDist('maquinas/x-5-0-duo/index.html')).toContain('2 × 3 CV');
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL (arquivo inexistente).
- [ ] **Step 3:** Implemente.
- [ ] **Step 4:** Run `pnpm test:dist && pnpm check` → PASS.
- [ ] **Step 5: Commit** `feat: páginas de máquina com ficha técnica e comparação`

### Task 4: Página de fresas

**Files:**
- Create: `src/pages/fresas.astro`, `src/components/fresas/FresaProfile.astro`, `src/components/fresas/FresaCard.astro`, `src/components/fresas/FresaFilter.astro`, `src/scripts/fresa-filter.ts`
- Modify: `tests/dist.test.ts`

**Interfaces:**
- Consumes: `fresas`, `materiais`, `fresaMessage`, `waLink`, `Breadcrumb`, `QuoteSection model="Fresas"`.
- Produces:
  - `FresaProfile` props `{ perfil: Perfil }`: SVG 160×200 em `currentColor` com traço de 1,5 px. Desenha a haste (retângulo superior) e a parte de corte conforme o perfil:
    - hélice inclinada para cima ou para baixo;
    - compressão = duas hélices opostas;
    - `v` = ponta em ângulo;
    - esférica = ponta arredondada;
    - rebaixo = cabeça larga e curta;
    - 1 e 2 cortes = arestas retas.
    - Leva `role="img"` e `aria-label` com o nome.
  - `FresaCard` props `{ fresa: Fresa }` → `<article data-materiais="acm acrilico ...">`.
  - Filtro: `<div role="group" aria-label="Filtrar por material">`, com o botão "Todos" mais um botão por material (`aria-pressed`) e `<p aria-live="polite">` com "8 tipos" ou "2 tipos para ACM".
  - `fresa-filter.ts`: `aplicarFiltro(root: HTMLElement, m: Material | null): number` alterna o atributo `hidden` nos cartões e devolve a contagem visível.

Seções da página:
1. Topo com breadcrumb: h1 "Fresas para router CNC", com uma linha dizendo que a CM vende todos os tipos e envia medidas e preço pelo WhatsApp.
2. Filtro e grade (4 colunas a 1440 px, 2 a 768 px, 1 a 390 px).
3. "Como escolher a fresa": 3 regras curtas por material.
4. `QuoteSection`.

JSON-LD `ItemList` com os 8 nomes.

- [ ] **Step 1: Write the failing test** (`readDist('fresas/index.html')`):

```ts
expect((f.match(/<article[^>]*data-materiais=/g) ?? []).length).toBe(8);
expect(f).not.toMatch(/<article[^>]*data-materiais=[^>]*hidden/);
expect(f).toContain(encodeURIComponent('Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa Compressão.'));
expect(f).toContain('aria-pressed="true"');
expect(f).toContain('"@type":"ItemList"');
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente.
- [ ] **Step 4:** Run `pnpm test:dist` → PASS. Depois `pnpm preview` e Playwright (script no scratchpad):
  - clicar em ACM deixa 2 cartões visíveis e o contador em "2 tipos para ACM";
  - clicar em Todos volta a 8;
  - Tab até o botão e Enter também funciona.
- [ ] **Step 5: Commit** `feat: página de fresas com filtro por material`

### Task 5: Home atualizada

**Files:**
- Modify: `src/components/ProductFeature.astro`, `src/pages/index.astro`, `tests/dist.test.ts`
- Create: `src/components/FresasTeaser.astro`

**Interfaces:**
- Consumes: `featuredRouters`, `fresas` (destaques), `FresaProfile`, `href`.
- Produces:
  - `ProductFeature` ganha o link secundário "Ver ficha técnica", que leva a `href('maquinas/<slug>/')`;
  - a seção `#fresas` na home, com 4 cartões compactos dos destaques e o botão "Ver todas as fresas", que leva a `href('fresas/')`;
  - a ordem da home fica: Hero, X, Force X, DUO, Fresas, Diferenciais, Depoimento, Como funciona, Contato.

- [ ] **Step 1: Write the failing test:**

```ts
expect(html).toContain('id="fresas"');
expect(html).toContain('Ver ficha técnica');
expect(html).toContain('Ver todas as fresas');
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente.
- [ ] **Step 4:** Run `pnpm test && pnpm test:dist && pnpm check` → PASS.
- [ ] **Step 5: Commit** `feat: home com fichas técnicas e destaque de fresas`

### Task 6: Verificação de layout, design e subpasta

**Files:**
- Create: `scripts/check-layout.mjs` (Playwright como devDependency; script `test:layout`)
- Modify: `package.json`

**Interfaces:**
- `scripts/check-layout.mjs <baseUrl>` percorre `/`, `/maquinas/cmrouter-x/`, `/maquinas/force-x/`, `/maquinas/x-5-0-duo/` e `/fresas/` nos tamanhos 1920×1080, 1536×864, 1440×900, 1366×768, 1280×720, 1024×768, 768×1024, 390×844, 360×640 e 320×568.
- Ele falha (exit 1) se:
  - algum elemento passar do fim da sua seção;
  - algum texto ficar cortado por um ancestral com `overflow` diferente de `visible`;
  - houver rolagem lateral;
  - houver erro no console;
  - houver resposta ≥ 400.
- É a lógica do `clip2.mjs` usado na correção anterior, mais console e rede.

- [ ] **Step 1:** `pnpm add -D playwright` e `pnpm exec playwright install chromium-headless-shell`. Escreva o script e o comando `"test:layout": "node scripts/check-layout.mjs http://localhost:4321"`.
- [ ] **Step 2:** Run `pnpm build && pnpm preview` e `pnpm test:layout` → exit 0. Corrija o que ele listar.
- [ ] **Step 3: Subpasta:**
  - Run `BASE_PATH=/cmEquipamentos SITE_URL=https://igorgmnzmonte.github.io pnpm build`.
  - Run `grep -rhoE '(href|src)="/[^"]*"' dist | grep -v '"/cmEquipamentos'` → saída vazia.
  - Sirva `dist` em `/cmEquipamentos/` e rode o `check-layout` contra essa URL → exit 0.
- [ ] **Step 4: Gate da `design-taste-frontend`:**
  - Rode em `dist/index.html` e em `dist/maquinas/force-x/index.html` (`--start ... --root dist --kind product`, 3 rodadas cada).
  - Corrija os FAILs que não contrariam o spec.
  - Os que contrariam (altura mínima de seção; telefone e endereço reais; idioma do `copy-headings`; tamanho da foto no hero) vão para `.taste-skill/waivers.json`, com o motivo.
- [ ] **Step 5: Lighthouse mobile** em `/`, `/maquinas/force-x/` e `/fresas/`: ≥ 90 em Performance, Acessibilidade, Boas práticas e SEO. Registre os números no commit.
- [ ] **Step 6: Commit** `test: verificação de layout em 10 tamanhos e ajustes do gate`
