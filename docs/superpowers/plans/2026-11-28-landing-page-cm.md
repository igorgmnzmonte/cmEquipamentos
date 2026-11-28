# Landing page CM Equipamentos — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o protótipo por uma landing page estática em Astro, no estilo "showroom claro e técnico", que leva ao orçamento pelo WhatsApp.

**Architecture:** Projeto Astro na raiz do repositório. Conteúdo em `src/data/*.ts` (tipado); lógica pura (links de WhatsApp, anos de mercado, placeholders) em `src/lib/*.ts` com testes Vitest. Uma página `src/pages/index.astro` compõe componentes por seção em `src/components/`. Testes de saída leem `dist/index.html` depois do build.

**Tech Stack:** Astro (última estável), Tailwind CSS v4 via `@tailwindcss/vite`, `@fontsource/archivo` e `@fontsource-variable/inter`, Vitest, pnpm, Node 24.

**Spec:** `docs/superpowers/specs/2026-11-28-landing-page-cm-design.md`

## Global Constraints

- Gerenciador: `pnpm` (npm não está instalado).
- Idioma: `pt-BR` em todo o texto e em `<html lang>`.
- WhatsApp: `5583998012706`, exibido como `(83) 99801-2706`. Link base: `https://wa.me/5583998012706`.
- Endereço: `Av. Santa Isabel, 76 — Cabedelo, PB`. Fundada em `2017`.
- Redes: `https://www.instagram.com/cm.equipamentos/`, `https://www.facebook.com/cmsignequipamentos`, `https://www.youtube.com/channel/UCYI3NGvI8-galEGv9K2_ycQ`.
- Nunca usar "maior do Nordeste". Título do hero: "Pioneira na fabricação de router CNC no Nordeste."
- Sem e-mail na página (não confirmado).
- Cores (tokens Tailwind `@theme`): `--color-surface: #F4F9FD`, `--color-wash: #E3F2FC`, `--color-brand: #1E9BE0`, `--color-deep: #0A5A9C`, `--color-ink: #0D1B2A`, `--color-muted: #4A5B6C`, `--color-line: #D6E6F2`. Fundo branco.
- Fontes: Archivo (títulos, 700/800, `font-variant-numeric: tabular-nums` nos números de spec) e Inter (texto).
- Imagens de produto sempre via `astro:assets` `<Image>`/`<Picture>` em cartões com moldura; nunca mais largas que a largura nativa (684–932 px).
- Animações só com `prefers-reduced-motion: no-preference`.
- Anti-slop: sem gradientes roxos, sem emojis, sem textos vazios ("soluções inovadoras de excelência").

## Review Focus

- Mensagens de WhatsApp com acentos, `&`, `#` e quebras de linha devem chegar intactas → teste de `waLink` com esses caracteres (Task 2).
- Formulário enviado com campos opcionais vazios não pode gerar linhas "Empresa: " vazias → teste de `formMessage` (Task 2).
- Celular estreito (360 px): menu fecha/abre por teclado e toque, sem rolagem horizontal → verificação manual na Task 7 (largura 360 px, `document.documentElement.scrollWidth <= 360`).
- Build com placeholders restantes deve avisar e **não falhar** (o cliente precisa de prévia) → teste de `collectPlaceholders` e checagem do log na Task 2.
- Virada de ano: "anos de mercado" calculado, nunca fixo → teste de `yearsSince` com data injetada (Task 2).

---

### Task 1: Scaffold Astro + Tailwind + Vitest, layout base e assets

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `tests/dist.test.ts`
- Move: todos os `*.png` e `logo_index.png` da raiz → `src/assets/` (com `git mv`)
- Delete: `index.html`

**Interfaces:**
- Produces: `BaseLayout` com props `{ title: string; description: string }` e `<slot />`; tokens de cor do Global Constraints como utilitários Tailwind (`bg-wash`, `text-deep`, etc.); utilitários `font-display` (Archivo) e `font-sans` (Inter); helper de teste `readDist(): string` exportado de `tests/helpers.ts`, que lê `dist/index.html`.
- Scripts: `dev`, `build`, `preview`, `test` (`vitest run tests/unit`), `test:dist` (`astro build && vitest run tests/dist.test.ts`).

- [ ] **Step 1:** `pnpm init` e `pnpm add astro tailwindcss @tailwindcss/vite @fontsource/archivo @fontsource-variable/inter` e `pnpm add -D vitest typescript @astrojs/check`. `.gitignore`: `node_modules`, `dist`, `.astro`.
- [ ] **Step 2: Write the failing test** `tests/dist.test.ts`:

```ts
it('base layout', () => {
  const html = readDist();
  expect(html).toMatch(/<html[^>]*lang="pt-BR"/);
  expect(html).toContain('<title>CM Equipamentos');
});
```

- [ ] **Step 3:** Run `pnpm test:dist` → FAIL (não há projeto ainda).
- [ ] **Step 4:** Implemente o config, o `global.css` (`@import "tailwindcss"`, `@theme` com os tokens, `@font-face` via imports do fontsource), o `BaseLayout` e um `index.astro` mínimo com o título "CM Equipamentos — Router CNC no Nordeste". Faça o `git mv` dos assets e o `git rm index.html`.
- [ ] **Step 5:** Run `pnpm test:dist` → PASS, e `pnpm astro check` → 0 errors.
- [ ] **Step 6: Commit** `feat: scaffold Astro + Tailwind e layout base`

### Task 2: Dados e lógica pura (TDD)

**Files:**
- Create: `src/data/site.ts`, `src/data/stats.ts`, `src/data/products.ts`, `src/data/content.ts`, `src/lib/whatsapp.ts`, `src/lib/years.ts`, `src/lib/placeholders.ts`, `src/integrations/placeholder-warning.ts`, `tests/unit/whatsapp.test.ts`, `tests/unit/years.test.ts`, `tests/unit/placeholders.test.ts`
- Modify: `astro.config.mjs` (registrar a integration)

**Interfaces:**
- Produces:
  - `site: { name: 'CM Equipamentos'; whatsapp: '5583998012706'; phoneDisplay: '(83) 99801-2706'; address: { street: 'Av. Santa Isabel, 76'; city: 'Cabedelo'; state: 'PB' }; foundedYear: 2017; social: { instagram; facebook; youtube } }`
  - `type Stat = { value: number | 'years'; prefix?: string; suffix?: string; label: string; placeholder?: boolean }`; `stats: Stat[]` = anos de mercado (`'years'`), `500` `+` "máquinas entregues" (placeholder), `9` "estados atendidos" (placeholder), `1` " ano" "de garantia de fábrica".
  - `type Spec = { label: string; value: string }`; `type Product = { id: string; name: string; eyebrow: string; description: string; specs: Spec[]; image: ImageMetadata; imageAlt: string; badge?: string }`; `featuredRouters: Product[]` (X, Force X, X 5.0 DUO, com textos e specs do protótipo); `machines: Product[]` (Laser CO2, Fiber Split, `badge: 'Pronta entrega'`).
  - `type Series = { name: string; eyebrow: string; description: string; image: ImageMetadata; sizes: { model: string; area: string }[] }`; `series: Series[]` (X: 2.5 = 2500 × 1500 mm, 3.0 = 2750 × 1850 mm, 5.0 = 5000 × 1850 mm; Blue: 1.0 = 1200 × 1500 mm, 2.5 = 2500 × 1500 mm, 3.0 = 2750 × 1850 mm).
  - `content.ts`: `reasons: { title: string; text: string }[]` (6 itens do spec), `steps: { title: string; text: string }[]` (4 passos), `testimonial: { quote: string; author: 'Nova Print'; place: 'Recife-PE'; product: 'CMRouter 2.5' }`.
  - `waLink(message?: string): string` → `https://wa.me/5583998012706` + `?text=` com `encodeURIComponent` quando houver mensagem.
  - `quoteMessage(model?: string): string` → `"Olá! Vim pelo site e gostaria de um orçamento da <model>."` ou, sem modelo, `"Olá! Vim pelo site e gostaria de um orçamento."`
  - `type QuoteForm = { name: string; company?: string; city?: string; model?: string; message?: string }`; `formMessage(f: QuoteForm): string`.
  - `yearsSince(year: number, now?: Date): number`.
  - `collectPlaceholders(stats: Stat[]): string[]` → labels dos marcados.
  - `placeholderWarning(): AstroIntegration`, que no `astro:build:done` faz `logger.warn` com "Dados de exemplo pendentes: <labels>".

- [ ] **Step 1: Write the failing tests**

```ts
// whatsapp.test.ts
expect(waLink()).toBe('https://wa.me/5583998012706');
expect(waLink('Ação & #1\nok')).toBe('https://wa.me/5583998012706?text=A%C3%A7%C3%A3o%20%26%20%231%0Aok');
expect(quoteMessage('CMRouter Force X')).toBe('Olá! Vim pelo site e gostaria de um orçamento da CMRouter Force X.');
expect(formMessage({ name: 'Ana', model: 'Laser CO2' })).toBe('Olá! Vim pelo site e gostaria de um orçamento.\nNome: Ana\nModelo: Laser CO2');
expect(formMessage({ name: 'Ana', company: '  ', city: 'Natal-RN', message: 'Corte de MDF' }))
  .toBe('Olá! Vim pelo site e gostaria de um orçamento.\nNome: Ana\nCidade: Natal-RN\nMensagem: Corte de MDF');
// years.test.ts
expect(yearsSince(2017, new Date('2026-11-28'))).toBe(9);
expect(yearsSince(2017, new Date('2027-01-01'))).toBe(10);
// placeholders.test.ts
expect(collectPlaceholders(stats)).toEqual(['máquinas entregues', 'estados atendidos']);
```

Ordem das linhas em `formMessage`: Nome, Empresa, Cidade, Modelo, Mensagem; campos vazios ou só com espaços são omitidos (aplica `trim`).

- [ ] **Step 2:** Run `pnpm test` → FAIL (módulos inexistentes).
- [ ] **Step 3:** Implemente os dados e as funções com as assinaturas acima. `yearsSince` = diferença de anos-calendário (`now.getFullYear() - year`).
- [ ] **Step 4:** Run `pnpm test` → PASS. Run `pnpm build` → o log contém "Dados de exemplo pendentes: máquinas entregues, estados atendidos" e o exit code é 0.
- [ ] **Step 5: Commit** `feat: dados do site, links de WhatsApp e aviso de placeholders`

### Task 3: Cabeçalho, hero e botão flutuante de WhatsApp

**Files:**
- Create: `src/components/Header.astro`, `src/components/Hero.astro`, `src/components/WhatsAppFloat.astro`, `src/components/Button.astro`
- Modify: `src/pages/index.astro`, `tests/dist.test.ts`

**Interfaces:**
- Consumes: `site`, `waLink`, `quoteMessage`, `yearsSince`.
- Produces: `Button` com props `{ href: string; variant: 'primary' | 'secondary'; external?: boolean }` (externo → `target="_blank" rel="noopener"`). Âncoras de seção usadas pelo menu: `#linhas`, `#diferenciais`, `#como-funciona`, `#contato`.

- [ ] **Step 1: Write the failing test** (adicionar a `dist.test.ts`):

```ts
expect(html).toContain('Pioneira na fabricação de router CNC no Nordeste.');
expect(html).toContain('href="https://wa.me/5583998012706?text=');
expect(html).toMatch(/aria-label="Falar no WhatsApp"/);
for (const id of ['linhas', 'diferenciais', 'como-funciona', 'contato']) expect(html).toContain(`href="#${id}"`);
expect(html).not.toMatch(/maior do Nordeste/i);
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente. **Header:** fixo, fundo branco translúcido com `backdrop-blur` e linha `border-line` após rolar; logo `CMlogo.png`; menu mobile em `<button aria-expanded aria-controls>`, que fecha com Esc e ao clicar num link. **Hero:** subtítulo "Fabricação própria em Cabedelo-PB desde 2017, com instalação, treinamento e suporte de quem está perto."; CTAs "Solicitar orçamento" (`waLink(quoteMessage())`) e "Conhecer as linhas" (`#linhas`); imagem `Router5.0duo.png` num "palco" `bg-wash` com uma faixa diagonal em `brand`, `loading="eager" fetchpriority="high"`; entrada com fade/translate. **WhatsAppFloat:** canto inferior direito, verde `#25D366`, ícone SVG inline.
- [ ] **Step 4:** Run `pnpm test:dist` → PASS.
- [ ] **Step 5: Commit** `feat: cabeçalho, hero e WhatsApp flutuante`

### Task 4: Faixa de números, linhas de router, tamanhos de mesa, Laser e Fiber

**Files:**
- Create: `src/components/StatsBand.astro`, `src/components/ProductLines.astro`, `src/components/ProductFeature.astro`, `src/components/TableSizes.astro`, `src/components/Machines.astro`, `src/scripts/counters.ts`
- Modify: `src/pages/index.astro`, `tests/dist.test.ts`

**Interfaces:**
- Consumes: `stats`, `yearsSince`, `featuredRouters`, `series`, `machines`, `waLink`, `quoteMessage`, `Button`.
- Produces: `ProductFeature` com props `{ product: Product; reverse?: boolean }`; atributo `data-count="<n>"` nos números animados; classe `is-placeholder` (contorno tracejado + etiqueta "exemplo") **só quando** `import.meta.env.DEV && stat.placeholder`.

- [ ] **Step 1: Write the failing test:**

```ts
expect(html).toContain('id="linhas"');
for (const n of ['CMRouter X', 'Force X', 'X 5.0 DUO', 'CMRouter Blue', 'Laser CO2', 'Fiber Split']) expect(html).toContain(n);
expect(html).toContain('5000 × 1850 mm');
expect(html).toContain('Pronta entrega');
expect(html).toContain(encodeURIComponent('Olá! Vim pelo site e gostaria de um orçamento da CMRouter Force X.'));
expect(html).not.toContain('is-placeholder'); // build de produção
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente. **StatsBand:** 4 colunas (2 no mobile), números grandes em Archivo `tabular-nums`, separadores finos; `counters.ts` anima de 0 ao valor com `IntersectionObserver`, uma única vez, e mostra o valor final direto com reduced-motion; o HTML já traz o valor final, para não depender de JS. **ProductLines:** `ProductFeature` alternando lados; cartão da imagem com moldura `border-line`, fundo `surface`; specs em grade 2×2 com label em `muted` e valor em Archivo; botão de orçamento por modelo. **TableSizes:** duas colunas (Série X, Blue) com `RouterX.png`/`RouterBlue.png` e a lista modelo → área em tabela. **Machines:** dois cartões com `laser.png`/`fiber.png`, specs do spec e selo `badge`.
- [ ] **Step 4:** Run `pnpm test:dist` → PASS; `pnpm dev` → números de exemplo aparecem com contorno tracejado.
- [ ] **Step 5: Commit** `feat: números, linhas de router, tamanhos e Laser/Fiber`

### Task 5: Por que a CM, depoimento e como funciona

**Files:**
- Create: `src/components/WhyCM.astro`, `src/components/Testimonial.astro`, `src/components/HowItWorks.astro`
- Modify: `src/pages/index.astro`, `tests/dist.test.ts`

**Interfaces:**
- Consumes: `reasons`, `testimonial`, `steps`.

- [ ] **Step 1: Write the failing test:**

```ts
expect(html).toContain('id="diferenciais"');
expect(html).toContain('id="como-funciona"');
expect(html).toContain('Nova Print');
expect(html).toContain('Treinamento operacional');
expect((html.match(/data-step=/g) ?? []).length).toBe(4);
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente. **WhyCM:** título "Mais que uma máquina: uma fábrica do seu lado."; 6 itens em grade com ícones SVG de traço fino em `brand` (sem os PNGs antigos `factor/garantia/client`), com um item de destaque maior para "Fabricação própria no Nordeste", para fugir de cards idênticos. **Testimonial:** aspas grandes em `brand`, citação em `ink`, autor/local/produto em `muted`, fundo `wash`. **HowItWorks:** 4 passos numerados (`data-step`) ligados por uma linha horizontal no desktop e vertical no mobile.
- [ ] **Step 4:** Run `pnpm test:dist` → PASS.
- [ ] **Step 5: Commit** `feat: diferenciais, depoimento e como funciona`

### Task 6: Orçamento (formulário → WhatsApp) e rodapé

**Files:**
- Create: `src/components/QuoteSection.astro`, `src/scripts/quote-form.ts`, `src/components/Footer.astro`
- Modify: `src/pages/index.astro`, `tests/dist.test.ts`

**Interfaces:**
- Consumes: `formMessage`, `waLink`, `site`, `featuredRouters`, `series`, `machines`.
- Produces: `<form id="quote-form">` com `name` (obrigatório), `company`, `city`, `model` (`<select>` com todos os modelos + "Não sei, preciso de consultoria"), `message`.

- [ ] **Step 1: Write the failing test:**

```ts
expect(html).toContain('id="contato"');
expect(html).toMatch(/<form[^>]*id="quote-form"/);
expect(html).toMatch(/name="name"[^>]*required|required[^>]*name="name"/);
expect(html).toContain('Av. Santa Isabel, 76');
expect(html).toContain('(83) 99801-2706');
expect(html).toContain('instagram.com/cm.equipamentos');
expect(html).not.toContain('@cmequipamentos.com.br');
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente. `quote-form.ts`: no `submit`, `preventDefault`, monta um `QuoteForm` a partir de `FormData`, e `window.open(waLink(formMessage(f)), '_blank', 'noopener')`. Usa a validação nativa (`required`) e labels visíveis. Ao lado do formulário: WhatsApp, endereço com link "Ver no mapa" (`https://www.google.com/maps/search/?api=1&query=` + endereço codificado) e redes. **Footer:** logo, a frase "Indústria nordestina de router CNC, laser CO2 e laser fiber.", contato, redes (SVG inline com `aria-label`), `© {ano atual} CM Equipamentos`.
- [ ] **Step 4:** Run `pnpm test:dist` → PASS. `pnpm preview` → preencher nome + modelo e enviar abre o WhatsApp com a mensagem esperada.
- [ ] **Step 5: Commit** `feat: formulário de orçamento via WhatsApp e rodapé`

### Task 7: SEO, favicon e verificação final

**Files:**
- Create: `public/favicon.png` (gerado do `CMlogo.png`), `src/components/Seo.astro`
- Modify: `src/layouts/BaseLayout.astro`, `tests/dist.test.ts`

**Interfaces:**
- Consumes: `site`. Imagem OG: `Router5.0duo.png` via `getImage()` do `astro:assets`.

- [ ] **Step 1: Write the failing test:**

```ts
expect(html).toMatch(/<meta name="description" content="[^"]{80,160}"/);
expect(html).toContain('property="og:image"');
const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
expect(ld['@type']).toBe('LocalBusiness');
expect(ld.address.addressLocality).toBe('Cabedelo');
expect(ld.telephone).toBe('+55 83 99801-2706');
expect(html).toContain('rel="icon"');
```

- [ ] **Step 2:** Run `pnpm test:dist` → FAIL.
- [ ] **Step 3:** Implemente o `Seo.astro` (description: "Fabricante de router CNC, laser CO2 e laser fiber em Cabedelo-PB desde 2017. Instalação, treinamento e suporte em todo o Nordeste.", `og:title`, `og:description`, `og:image`, `og:locale` `pt_BR`, JSON-LD `LocalBusiness` com `name`, `foundingDate: '2017'`, `address`, `telephone`, `sameAs` com as redes). Adicione `site: 'https://www.cmequipamentos.com.br'` no `astro.config.mjs`.
- [ ] **Step 4:** Run `pnpm test && pnpm test:dist && pnpm astro check` → tudo PASS, 0 errors.
- [ ] **Step 5: Verificação no navegador** (`pnpm preview`): em 360 px, `document.documentElement.scrollWidth <= 360` e o menu abre/fecha por toque e teclado (Tab, Enter, Esc); em 1440 px o layout não estica as imagens além da largura nativa. Rode o Lighthouse mobile (`pnpm dlx lighthouse http://localhost:4321 --form-factor=mobile --only-categories=performance,accessibility,seo --quiet --chrome-flags="--headless"`): Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95. Registre os números no commit.
- [ ] **Step 6: Commit** `feat: SEO, favicon e verificação final`
