# CM Equipamentos — site institucional

Site da **CM Equipamentos**, fabricante de router CNC em Cabedelo-PB, fundada em 2017. O objetivo é apresentar a empresa e as máquinas e levar o visitante a pedir orçamento pelo WhatsApp.

- **No ar (prévia):** https://igorgmnzmonte.github.io/cmEquipamentos/
- **Ação principal:** "Solicitar orçamento", que abre o WhatsApp comercial com a mensagem já preenchida (modelo, nome, cidade).

## O que o site tem

| Página | Conteúdo |
|---|---|
| `/` | Apresentação, as 3 linhas de router, fresas em destaque, diferenciais, depoimento, como funciona a compra e orçamento |
| `/maquinas/cmrouter-x/`, `/maquinas/force-x/`, `/maquinas/x-5-0-duo/` | Ficha técnica, o que acompanha, comparação entre as máquinas e orçamento com o modelo já selecionado |
| `/fresas/` | Catálogo de fresas por tipo, com desenho técnico, filtro por material e consulta de medidas e preço pelo WhatsApp |

Não há backend: o formulário monta a mensagem e abre o WhatsApp. Cada página tem título, descrição e dados estruturados (JSON-LD) próprios para o Google.

## Stack

- **[Astro](https://astro.build) 7:** gera um site estático (HTML pronto, quase sem JavaScript) e otimiza as imagens (WebP/AVIF e tamanhos por tela).
- **[Tailwind CSS](https://tailwindcss.com) 4:** estilos, com as cores da marca como tokens em `src/styles/global.css`.
- **Fontes:** Archivo (títulos) e Inter (texto), servidas pelo próprio site via `@fontsource`.
- **TypeScript:** dados e lógica tipados.
- **Testes:**
  - **[Vitest](https://vitest.dev):** testes unitários (com happy-dom para o filtro de fresas) e testes do HTML gerado.
  - **[Playwright](https://playwright.dev):** checagem de layout em 10 tamanhos de tela.
- **Camada de movimento:** micro-interações e entrada do topo da página, vindas da skill de design *tasteskill*. Os arquivos ficam em `public/assets/` e não devem ser editados.
- **Deploy:** GitHub Actions publica no GitHub Pages a cada push na `master`.
- **Gerenciador de pacotes:** pnpm (versão fixada em `package.json`).

## Como rodar

Requer Node 24 e pnpm.

```bash
pnpm install
pnpm dev        # servidor de desenvolvimento em http://localhost:4321
pnpm build      # gera o site em dist/
pnpm preview    # serve o dist/ localmente
```

### Testes

```bash
pnpm test         # testes unitários (dados, WhatsApp, filtro, caminhos)
pnpm test:dist    # gera o site e testa o HTML das 5 páginas, também na subpasta do Pages
pnpm check        # checagem de tipos do Astro
pnpm test:layout  # com `pnpm preview` rodando: procura conteúdo cortado em 10 tamanhos de tela
```

O CI roda só `pnpm test`, porque o `test:layout` precisa de um navegador.

## Onde editar o conteúdo

O texto, os produtos e os contatos ficam em `src/data/`, separados do layout:

| Arquivo | Conteúdo |
|---|---|
| `site.ts` | Nome, WhatsApp, endereço, ano de fundação e redes sociais |
| `products.ts` | Máquinas: especificações, mesas, aplicações e fotos |
| `fresas.ts` | Tipos de fresa, uso de cada um e materiais (é o que alimenta o filtro) |
| `content.ts` | Diferenciais, passos da compra, o que acompanha a máquina e depoimento |
| `stats.ts` | Faixa de números (os itens com `placeholder: true` são exemplos) |

As fotos ficam em `src/assets/`.

## Deploy

O workflow `.github/workflows/deploy.yml` instala as dependências, roda os testes, gera o site e publica no GitHub Pages. Em **Settings → Pages**, a fonte precisa ser **GitHub Actions**.

O site é servido na subpasta `/cmEquipamentos/`, definida pelas variáveis `SITE_URL` e `BASE_PATH` do workflow. Todo link interno passa pelos helpers `href()` e `asset()` de `src/lib/base-path.ts`.

**Para usar o domínio próprio** (`cmequipamentos.com.br`): troque `SITE_URL` no workflow e apague `BASE_PATH`.

## Pendências com o cliente

- **Números da faixa de prova social:** "500+ máquinas" e "9 estados" são exemplos. Enquanto não forem trocados, o build mostra um aviso e o modo de desenvolvimento os destaca.
- **Garantia de 1 ano:** confirmar o prazo.
- **Materiais de cada tipo de fresa:** revisar em `src/data/fresas.ts`.
- **Serviços:** confirmar suporte vitalício, treinamento gratuito, financiamento e e-mail de contato. Só entram no site depois de confirmados.
- **Fotos em alta resolução** das máquinas, das fresas e da fábrica.

## Documentação do projeto

O design e os planos de implementação estão em `docs/superpowers/`.
