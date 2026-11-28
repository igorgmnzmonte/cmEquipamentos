# Site CM Equipamentos v2: páginas por máquina e catálogo de fresas

Data: 2026-11-28 · Substitui, no que conflitar, `2026-11-28-landing-page-cm-design.md`.

## Intenção

O pai do usuário (dono da CM) quer um site **melhor e mais moderno que o da concorrente Rhino Máquinas** (rhinomaquinas.com.br). A Rhino ganha hoje em: uma página por máquina com ficha técnica, prova social numérica, serviços destacados (suporte vitalício, treinamento gratuito, financiamento) e blog. A CM ganha em visual e pode ganhar num ponto que a Rhino não tem: **fresas**. A Rhino não tem fresas no site, só um botão "Acessórios" para o WhatsApp.

Mudanças de catálogo pedidas pelo cliente:
- **Saem:** CMRouter Blue, Laser CO2 e Fiber Split (descontinuadas).
- **Ficam:** CMRouter X, CMRouter Force X e CMRouter X 5.0 DUO.
- **Entram:** fresas para router. A CM vende "de todo tipo"; não há lista de itens, medidas, preços nem fotos.

## Metas

- **Estrutura multipágina:** Início, uma página por máquina e uma página de Fresas, cada uma indexável no Google (título, descrição e JSON-LD próprios).
- **Catálogo de fresas por tipo,** com filtro por material. Cada tipo tem um botão que abre o WhatsApp já dizendo qual fresa.
- **Ficha técnica de cada máquina** mais completa que a da landing: specs, mesas, aplicações e o que acompanha, só com dados conhecidos.
- **Design limpo e original,** guiado pelas skills `design-taste-frontend` e `frontend-design`, mantendo a identidade já aprovada (branco, azul claro, azul do logo, Archivo + Inter).
- **Sem regressões:** nada cortado em nenhuma tela de 320×568 a 1920×1080; deploy no GitHub Pages em `/cmEquipamentos/` continua funcionando.

## Fora do escopo

Blog, loja ou carrinho, preços, área do cliente, versão em espanhol, migração do domínio.

## Anti-metas

- Inventar medidas, preços, números ou depoimentos. O que faltar fica pendente e marcado.
- Fotos de banco que mostrem fresas ou máquinas de outra marca como se fossem da CM.
- Copiar layout, texto ou elementos do site da Rhino.
- Voltar a usar altura fixa de seção que corta conteúdo (o bug já corrigido em `fix/secoes-cortadas`).

## Abordagens consideradas

1. **Site multipágina com Astro (escolhida pelo usuário).** Rotas estáticas geradas dos dados (`getStaticPaths`). Cada máquina e a página de fresas competem no Google, como na Rhino.
2. **Landing ampliada.** Uma página só, com seção de fresas. Menos trabalho, mas uma página compete por tudo e fica apertada a cada produto novo.

## Estrutura e rotas

Todas respeitam `BASE_PATH`. Links internos passam por um helper `href(path)` baseado em `joinBase`.

| Rota | Conteúdo |
|---|---|
| `/` | Hero; as 3 máquinas (resumo + "Ver ficha técnica"); faixa de fresas (tipos em destaque + "Ver todas as fresas"); diferenciais; depoimento; como funciona; contato; fechamento |
| `/maquinas/cmrouter-x/`, `/maquinas/force-x/`, `/maquinas/x-5-0-duo/` | Topo com foto e ação; ficha técnica completa; mesas (X); aplicações; o que acompanha (instalação, treinamento, garantia); comparação rápida com as outras duas; orçamento |
| `/fresas/` | Topo; filtro por material; grade de tipos; guia curto "Como escolher a fresa"; orçamento |

**Navegação:** Máquinas (as 3), Fresas, Diferenciais, Contato, mais o botão "Solicitar orçamento". Menu móvel em tela cheia. Breadcrumb nas páginas internas.

## Fresas

Dados em `src/data/fresas.ts`. Cada tipo tem `id`, `nome`, `paraQue` (1 frase), `materiais` (lista do conjunto fixo abaixo), `perfil` (identificador do desenho SVG) e `destaque` (aparece na home).

**Materiais do filtro:** MDF e compensado, Madeira maciça, ACM, Acrílico, Alumínio, PVC e espumados.

**Tipos (conteúdo técnico padrão, sem medidas):**

| Tipo | Uso |
|---|---|
| Topo reto 1 corte | Acrílico, ACM, alumínio, PVC; acabamento liso e boa saída de cavaco |
| Topo reto 2 cortes | MDF, compensado, madeira |
| Helicoidal corte para cima (up-cut) | Desbaste e furos, puxa o cavaco para fora |
| Helicoidal corte para baixo (down-cut) | Face superior sem lascar, melamínico |
| Compressão | MDF melamínico/BP sem lascar dos dois lados |
| V para gravação e vinco | Gravação, chanfro e vinco de ACM para dobra (60°, 90°, 135°) |
| Ponta esférica | Relevos e usinagem 3D |
| Fresa de rebaixo / planificar | Rebaixos e planificação da mesa de sacrifício |

**Imagem de cada tipo:** desenho técnico SVG do perfil da fresa (silhueta, haste, hélice ou ângulo), no traço e nas cores do site, até chegarem fotos reais. Isso é uma ilustração de catálogo, não uma foto falsa.

**Filtro:** botões de material (`aria-pressed`). Sem JS, todos os tipos aparecem. Com filtro, os cartões que não servem são ocultados e um contador anuncia "N tipos para ACM" (`aria-live`).

**Ação por tipo:** "Consultar medidas e preço" abre o WhatsApp com "Olá! Vim pelo site e gostaria de consultar medidas e preço da fresa <tipo>."

## Máquinas

Dados em `src/data/products.ts`, cada uma com `slug`. Specs como hoje. **Aplicações** por máquina, derivadas do que o cliente já publicou:
- **X:** marcenaria e comunicação visual.
- **Force X:** marcenaria de alta produção.
- **DUO:** corte e vinco de ACM.

**O que acompanha:** instalação, treinamento do operador e garantia (1 ano, pendente de confirmação).

Campos ainda sem dado (profundidade por passada, materiais por máquina) **não aparecem**: nada de campo vazio ou "a definir" na página.

## Remoções

Saem Blue, Laser CO2 e Fiber: dados, imagens (`RouterBlue.png`, `laser.png`, `fiber.png`), `Machines.astro` e as opções do formulário. O seletor do formulário passa a ter as 3 máquinas (X com os 3 tamanhos), "Fresas" e "Ainda não sei".

## Design

**Base:** a identidade aprovada (tokens em `global.css`, `.wrap`, grid de 12, motion do kit, momento `picture-develops`), seções com **altura mínima** de uma tela (não fixa).

**Originalidade:** o elemento gráfico próprio é a **diagonal do "X"/logo**. Ela já aparece no hero e no painel, e passa a ser também:
- o fundo do topo das páginas de máquina;
- o perfil técnico das fresas.

Desenhos de perfil em traço fino azul sobre `surface`. Grade de fresas com cartões iguais, uma só família, efeito de passar o mouse do kit (sobe 2 px).

**Página de máquina:** a ficha técnica em tabela grande e legível, números em Archivo tabular, alinhada ao grid.

## Qualidade e verificação

- **Testes unitários:** filtro de fresas (`fresasPorMaterial`), mensagens de WhatsApp das fresas, helper `href`, slugs únicos.
- **Testes do build:** as 5 páginas existem, cada uma com título, descrição, canonical e JSON-LD (`Product` nas máquinas, `ItemList` nas fresas); nenhum vestígio de Blue, Laser ou Fiber; links internos com o prefixo de `BASE_PATH`.
- **Navegador:** medição de corte em 10 tamanhos de tela em todas as páginas; filtro funcionando com mouse, teclado e sem JS.
- **Gate da `design-taste-frontend`:** na home e numa página de máquina. Os FAILs que contrariam decisões deste documento (altura mínima, dados reais do cliente) ficam registrados como dispensas.
- **Lighthouse mobile:** ≥ 90 nas quatro categorias, nas 3 páginas tipo.
- **Code review** da branch inteira no final, com correção dos achados importantes.

## Pendências com o cliente (marcadas no código, não inventadas)

1. Números reais da faixa de prova social (hoje fictícios: 500+ máquinas, 9 estados).
2. Suporte vitalício? Treinamento gratuito? Financiamento/parcelamento? E-mail?
3. Garantia de 1 ano (confirmar).
4. Profundidade de corte por passada e materiais por máquina.
5. Fotos de fresas, fábrica e trabalhos; mais depoimentos.
6. Medidas e preços das fresas, caso queiram publicar.
7. Revisar o mapeamento de materiais de cada tipo de fresa (`src/data/fresas.ts`).

## Decisões tomadas na revisão do documento (minhas, para o cliente conferir)

- **Fotos por página:**
  - X: `linhaX.png` no topo e `RouterX.png` (recortada) nas mesas.
  - Force X: `linhaForce.png`, com o momento `picture-develops`.
  - DUO: `Router5.0duo.png`.
  - Home: continua com `RouterX.png` no hero.
  - A comparação entre máquinas é uma tabela de texto, sem fotos.
- **Comparação rápida:** só os campos que as 3 têm (controladora, motor, spindle, deslocamento). Campo sem dado não aparece, aqui também.
- **Conteúdo pendente:**
  - A faixa de números segue marcada como exemplo, como hoje.
  - "Garantia de 1 ano" e "treinamento do operador" ficam, porque já estavam publicados.
  - "Suporte vitalício", "treinamento gratuito" e financiamento **não entram** até o cliente confirmar.
- **Materiais de cada fresa:** mapeados por mim pelo uso técnico padrão. Ficam num único arquivo de dados para o cliente revisar, e isso entra na lista de pendências.
- **Redirecionamentos:** não há URLs antigas a redirecionar, porque o site anterior era uma página só. A âncora `#linhas` da home continua existindo. O canonical usa `site` + `base` e acompanha a troca para o domínio próprio pelo workflow.

## Decisões deixadas para quem implementa

Textos finais dentro do tom (direto, técnico), detalhes visuais dos desenhos de perfil, ordem fina das seções das páginas de máquina.
