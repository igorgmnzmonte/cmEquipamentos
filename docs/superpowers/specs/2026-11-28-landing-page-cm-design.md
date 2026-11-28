# Landing page CM Equipamentos — Design

Data: 2026-11-28

## Intenção

Refazer do zero a presença online da CM Equipamentos, fabricante de router CNC, laser CO2 e laser fiber em Cabedelo-PB (fundada em 2017). O site atual (Wix, www.cmequipamentos.com.br) e o protótipo `index.html` deste repositório não agradaram ao cliente. O objetivo é **presença de marca forte**: quem chega deve sair convencido de que a CM é uma indústria séria e grande do Nordeste, e a ação principal é **pedir orçamento pelo WhatsApp**.

Nesta fase é **uma única landing page**. Páginas por produto ficam para depois.

## Metas

- Transmitir robustez industrial e confiança: fabricação própria, suporte, treinamento e garantia.
- Apresentar todas as linhas (CMRouter X, Force X, X 5.0 DUO, Blue, Laser CO2, Fiber Split) com specs legíveis.
- Levar ao WhatsApp com mensagem pré-preenchida, a partir de qualquer ponto da página.
- Carregar rápido no celular (Lighthouse Performance ≥ 90 no mobile) e ser bem indexada ("router CNC Nordeste", "router CNC Paraíba").
- Ficar bem no celular: boa parte do público vai chegar pelo Instagram.

## Fora do escopo (non-goals)

- Páginas individuais de produto, blog, loja, área de cliente.
- Backend próprio ou banco de dados.
- Migrar o domínio do Wix (decisão do cliente, depois da validação).

## Anti-metas (seria fracasso mesmo funcionando)

- Parecer template genérico ou "site feito por IA": cards iguais, gradientes roxos, ícones aleatórios, textos vazios ("soluções inovadoras de excelência").
- Fotos borradas ou esticadas. As imagens têm de 684 a 932 px de largura e não podem ocupar tela cheia.
- Publicar o site com números fictícios ou contato errado.
- Usar "a maior do Nordeste" sem comprovação (risco de questionamento no CONAR).

## Restrições

- **Paleta:** branco e azul claro. O azul do logo é a cor de marca.
- **Imagens:** as fotos de produto são peças de divulgação com texto e logo embutidos (ex.: "X 5.0 DUO — Agilidade e Produtividade"). Laser e Fiber vêm em cartões quadrados com faixa azul lateral. Elas devem ser enquadradas como **cartões/peças**, não recortadas como produto isolado.
- **Ambiente:** Node 24, gerenciador `pnpm` (npm não está instalado).
- **Contato confirmado:** WhatsApp (83) 99801-2706 → `https://wa.me/5583998012706`. Endereço: Av. Santa Isabel, 76, Cabedelo-PB.

## Abordagens consideradas

1. **Showroom claro e técnico (escolhida).** Fundo branco, lavagens em azul claro, máquinas como protagonistas em "palcos" com moldura, números de especificação grandes e movimento sutil na rolagem. Funciona com fotos de resolução média e passa seriedade industrial.
2. **Uma máquina por tela, em narrativa de rolagem.** É a mais impactante, mas exige fotos em alta resolução, que não existem hoje. Descartada por enquanto.
3. **Institucional com prova social em primeiro plano** (mapa, contadores, depoimentos). É a que melhor sustenta o porte, mas faltam dados reais. Incorporada como uma faixa de números e um depoimento dentro da abordagem 1.

**Stack:** Astro + Tailwind CSS + JS puro, site estático. O Astro otimiza as imagens (WebP/AVIF, `srcset`) e permite componentes e dados separados do layout, deixando o caminho aberto para páginas de produto no futuro. Descartados: HTML puro (repetição e nenhuma otimização de imagem) e Next.js/WordPress (pesados para uma landing page).

O cliente delegou as escolhas visuais e de stack. Tudo abaixo é proposta minha, a ser validada no resultado.

## Identidade visual

- **Cores** (validar contraste AA no build):
  - Fundo `#FFFFFF`; superfície alternada `#F4F9FD`; lavagem azul clara `#E3F2FC`.
  - Azul de marca (do logo) `#1E9BE0`, para destaques, ícones e detalhes.
  - Azul profundo `#0A5A9C`, para botões e links (contraste AA sobre branco).
  - Tinta `#0D1B2A` para títulos e `#4A5B6C` para texto secundário.
  - Verde do WhatsApp só no botão flutuante.
- **Tipografia:** Archivo (títulos, pesos 700–800, levemente condensada, com cara industrial) e Inter (texto), auto-hospedadas via `@fontsource`. Números de spec em Archivo, com algarismos tabulares.
- **Forma:** cantos discretos (8–12 px), linhas finas `#D6E6F2`, sem sombras pesadas. Um detalhe gráfico recorrente: a diagonal do "X" e do logo, como corte em faixas e divisores.
- **Movimento:** entrada suave no hero; revelação ao rolar (fade/translate curtos); contadores na faixa de números. Tudo respeita `prefers-reduced-motion`.

## Estrutura da página

```
1. Cabeçalho fixo   Logo · Linhas · Diferenciais · Como funciona · Contato · [Solicitar orçamento]
2. Hero             "Pioneira na fabricação de router CNC no Nordeste."
                    Subtítulo: fabricação própria em Cabedelo-PB desde 2017, suporte e treinamento.
                    [Solicitar orçamento] [Conhecer as linhas] · imagem X 5.0 DUO em palco azul claro
3. Faixa de números Anos de mercado (calculado de 2017) · máquinas entregues* · estados atendidos* · garantia 1 ano
4. Linhas           Destaques alternados (imagem/texto): CMRouter X · Force X · X 5.0 DUO (ACM)
                    com 4 specs cada (controladora, motor, spindle, deslocamento) e botão de orçamento por modelo
5. Tamanhos de mesa Séries X (2.5/3.0/5.0) e Blue (1.0/2.5/3.0) com as medidas
6. Laser e Fiber    Dois cartões: Laser CO2 e Fiber Split, com specs e selo "pronta entrega"
7. Por que a CM     Fabricação própria no Nordeste · estrutura de aço pesado · garantia 1 ano ·
                    treinamento operacional · peças de reposição locais · suporte dedicado
8. Depoimento       Nova Print (Recife-PE), CMRouter 2.5, com texto real do site atual
9. Como funciona    4 passos: Solicite · Consultoria · Proposta · Instalação e treinamento
10. Orçamento       Formulário (nome, empresa, cidade/UF, modelo, mensagem) que monta a mensagem
                    e abre o WhatsApp. Ao lado: WhatsApp, endereço, mapa estático/link, redes.
11. Rodapé          Logo, frase institucional, contato, Instagram/Facebook/YouTube, © ano
    Botão flutuante de WhatsApp em todas as telas.
```
`*` = número fictício para validação (ver abaixo).

## Conteúdo e dados

- Todo o conteúdo editável (produtos, specs, números, contato, depoimento) fica em `src/data/` (TypeScript), separado dos componentes.
- **Números fictícios:** cada um fica marcado com `placeholder: true` no arquivo de dados. Em modo desenvolvimento aparecem com um contorno tracejado e a etiqueta "exemplo". O `build` emite um aviso listando os placeholders restantes. Valores iniciais: 500+ máquinas entregues, 9 estados (todo o Nordeste).
- **Specs:** reaproveitadas do protótipo (linhas de router) e das imagens (Laser CO2: 1400×900 ou 1600×1000 mm, 100/150 W, chiller 5200, mesa móvel ou fixa; Fiber Split: 200×200 mm, 30 W, portátil de bancada).
- **Garantia de 1 ano:** vem do protótipo e precisa ser confirmada pelo cliente.
- **E-mail** (`contato@cmequipamentos.com.br` no protótipo): não confirmado. Fica fora até confirmação.
- Mensagens de WhatsApp pré-preenchidas por modelo, ex.: "Olá! Vim pelo site e gostaria de um orçamento da CMRouter Force X."

## SEO e técnica

- `<title>`, meta description, Open Graph com imagem, `lang="pt-BR"`, JSON-LD `LocalBusiness`/`Organization` com endereço de Cabedelo.
- Imagens via `astro:assets` (AVIF/WebP, `srcset`, `loading="lazy"` fora do hero). Hero com `fetchpriority="high"`.
- Favicon gerado a partir do `CMlogo.png`.
- Acessibilidade: contraste AA, foco visível, `alt` descritivo, navegação por teclado no menu mobile.

## Organização do repositório

- Projeto Astro na raiz. Imagens movidas para `src/assets/`.
- O `index.html` antigo é removido (fica no histórico do git).
- Deploy: build estático em `dist/`. A sugestão é hospedar na Cloudflare Pages para o cliente validar por um link de prévia. Apontar o domínio fica fora desta fase.

## Pendências com o cliente

1. Números reais da faixa de prova social.
2. Confirmar a garantia de 1 ano e o e-mail.
3. Fotos em alta resolução e fotos da fábrica, se existirem (melhoram muito o hero).
4. Mais depoimentos ou logos de clientes, se ele autorizar.

## Decisões deixadas para quem implementa

- Microcopy final dentro do tom definido (direto, técnico, sem jargão vazio).
- Detalhes de animação e breakpoints, desde que respeitem as restrições acima.
