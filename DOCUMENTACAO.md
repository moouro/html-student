# Documentação Técnica — `html-student`

Documentação consolidada da arquitetura, funcionalidades implementadas, sistema visual, skills aplicadas, histórico de entregas, qualidade de código e publicação do projeto `html-student`.

- **Produção**: https://html.mouro.dev
- **Cloudflare Pages**: https://html-student.pages.dev (deploy mais recente: https://f6ac910c.html-student.pages.dev)
- **Repositório**: https://github.com/moouro/html-student (`main`)

---

## 1. Visão Geral e Stack

O `html-student` é um guia de estudo e referência técnica sobre HTML moderno em português (`pt-BR`), construído como site estático (SSG) com foco em leitura rápida, acessibilidade nativa e experimentação direta no navegador. Integra a trilha Front-end ao lado de `https://css.mouro.dev` e `https://js.mouro.dev`.

### Dependências e Ferramentas (`package.json`)

- **Framework**: `astro` (`^5.7.0`) em modo estático (`output: "static"`).
- **Conteúdo**: `@astrojs/mdx` (`^4.2.0`) com Content Collections (`src/content.config.ts`) e destaque de sintaxe via Shiki (`github-dark-default`, `wrap: false` em `astro.config.mjs`).
- **Estilização**: CSS puro moderno organizado em camadas (`@layer reset, tokens, base, layout, prose, components`), variáveis semânticas, `clamp()`, Grid/Flexbox intrínsecos, nesting nativo, `@starting-style` e `::details-content` com `interpolate-size: allow-keywords`. Sem Tailwind CSS.
- **Interatividade**: elementos HTML nativos (`<dialog>`, `<details>`, `popover`, `<search>`, `<output>`, `inert`, `<template>`) com Vanilla JS/TypeScript mínimo.
- **Qualidade de código**: `@biomejs/biome` (`^1.9.4`) configurado em `biome.json` (indentação 2 espaços, aspas simples, ponto e vírgula obrigatório, `lineWidth: 100`, organização automática de imports).

---

## 2. Skills Utilizadas no Desenvolvimento

### Skills instaladas no repositório (`.agents/skills/` e `skills-lock.json`)

Todas as quatro skills abaixo pertencem ao pacote `emilkowalski/skills` (commit `64eb3deb9a5fbfa041faf783e0bc3fd635872e9c`):

| Skill | Aplicação no projeto |
| --- | --- |
| `emil-design-eng` | Direção visual dark mode técnica (`#0b0c0e` / `#111317` / `#171a20`), bordas `1px` semitransparentes, feedback tátil `:active { transform: scale(0.97) }`, largura fixa no botão `"Copiado!"` (`min-width: 88px`), hover restrito a `@media (hover: hover) and (pointer: fine)` e ausência de gradientes decorativos. |
| `animate` | Entradas via `@starting-style` (`<dialog>` em `scale(0.96)`, `[popover]` em `scale(0.95)`), saídas simétricas mais rápidas que a entrada, drawer mobile com `--ease-drawer`, rotação de chevron em `<details>` (`160ms var(--ease-out)`), abertura suave via `::details-content`, animação `check-pop` ao concluir lições e deslocamento de `3px` em `.resume-arrow`. |
| `remove-animations` | Abertura e fechamento instantâneos (`0ms`) na busca disparada por teclado (`Ctrl+K` / `/`), remoção de movimento posicional e de escala sob `@media (prefers-reduced-motion: reduce)` mantendo fades curtos de opacidade (`150ms`). |
| `break-ui` | Stress-test de layout em `360px`, `375px`, `768px`, `1024px` e `1440px`, uso de `min-width: 0` e `overflow-wrap: anywhere` em títulos/código inline, `tabular-nums` em contadores e barras de rolagem contidas em tabelas, além do toggle dev-only `Demo` / `Worst case` (`?break=worst`, excluído de `dist/`). |

### Skills externas/globais usadas nas etapas de revisão, orientação web e QA

| Skill | Aplicação no projeto |
| --- | --- |
| `human-writing` | Revisão editorial completa de páginas e lições em `pt-BR` técnico direto: voz ativa, frases curtas, zero emojis decorativos, remoção de negrito mecânico em início de listas, remoção de paralelismos negativos e regras de três artificiais, mantendo termos técnicos consagrados (`viewport`, `parser`, `DOM`, `LCP`, `CLS`, `landmark`, `Top Layer`, `fallback`, `Baseline`). |
| `modern-web-guidance` | Consulta de padrões atuais de plataforma para `<dialog>`, `closedby` com fallback nativo (`Esc` e `<form method="dialog">`), `<details>` exclusivo (`name`), `popover` (*light-dismiss*) e landmarks semânticas (`<search>`, `<nav aria-label>`). |
| `chrome-devtools` (e subagente `browser`) | Inspeção visual e funcional em desktop (`1440×900`), tablet (`1024×768`) e mobile (`375×812`), verificação de `localStorage`, cálculo de largura sem overflow horizontal, checagem de erros de console e requisições de rede. |

---

## 3. Estrutura de Arquivos

```text
html-student/
├── GEMINI.md                     # Diretrizes do projeto, tokens e registro das fases
├── README.md                     # Visão geral e comandos locais
├── DOCUMENTACAO.md               # Esta documentação técnica
├── astro.config.mjs              # Configuração Astro (site, MDX, Shiki)
├── biome.json                    # Configuração de lint e formatação
├── package.json                  # Dependências e scripts npm
├── skills-lock.json              # Lockfile das skills do emilkowalski/skills
├── public/
│   ├── _headers                  # Headers HTTP de segurança e cache imutável (/_astro/*)
│   └── images/
│       ├── demo-hero-compact.svg # Ilustração SVG para demo de <picture> (mobile)
│       └── demo-hero-wide.svg    # Ilustração SVG para demo de <picture> (desktop)
└── src/
    ├── content.config.ts         # Schema Zod da coleção lessons
    ├── lib/
    │   └── lessons.ts            # Ordenação das lições e índice de busca local
    ├── scripts/
    │   └── progress.ts           # Persistência em localStorage e backup JSON
    ├── layouts/
    │   └── DocsLayout.astro      # Shell de 3 colunas, skip-link, scripts globais e hidratação anti-flicker
    ├── components/
    │   ├── docs/
    │   │   ├── BrowserSupport.astro # Selos Baseline e versões mínimas por navegador
    │   │   ├── CodeCompare.astro    # Comparação "Erro comum" vs. "Jeito certo" (HTMHell)
    │   │   └── HtmlDemo.astro       # Código HTML copiável + preview isolado ao vivo
    │   └── layout/
    │       ├── Header.astro         # Barra superior, seletor HTML | CSS | JS, /projetos, /faq, busca e barra de leitura
    │       ├── ProgressDialog.astro # Modal nativo <dialog> para exportar/restaurar progresso JSON
    │       ├── SearchDialog.astro   # Modal nativo de busca local (Ctrl+K ou /)
    │       ├── Sidebar.astro        # Navegação lateral, contador X/10 concluídas e links de referência
    │       └── TableOfContents.astro# Sumário responsivo (recolhível no mobile/tablet, sticky no desktop)
    ├── pages/
    │   ├── index.astro              # Home com card de retomada, grade das 10 lições e referências
    │   ├── cheatsheet.astro         # Consulta rápida em 4 tabelas semânticas
    │   ├── projetos.astro           # 4 desafios em HTML puro + Projeto Contínuo (Etapa 1 de 3)
    │   ├── faq.astro                # FAQ sobre aprender HTML na era da IA (<details> independentes)
    │   └── licoes/
    │       └── [slug].astro         # Página dinâmica das lições com botão de conclusão e pager
    ├── content/lessons/             # 10 módulos em MDX (01 a 10)
    └── styles/
        ├── tokens.css               # Ordem das @layers, paleta laranja #f07845, tipografia e raios
        ├── base.css                 # Reset, foco visível, skip-link e prefers-reduced-motion
        ├── layout.css               # Header, shell 3 colunas, sidebar, mobile drawer e TOC
        ├── prose.css                # Tipografia de leitura (68ch), código inline e pager
        └── components.css           # HtmlDemo, CodeCompare, BrowserSupport, modais, /faq e /projetos
```

---

## 4. Evolução por Fases e Funcionalidades Implementadas

### Fase 1 — Base, Sistema Visual e 4 Lições Iniciais (`ef4a461`)
- Definição do layout de 3 colunas (`256px` sidebar esquerda, coluna central fluida com prose limitada a `68ch` e blocos largos até `84ch`, `220px` sumário direito sticky em `>= 1200px`).
- Criação dos três componentes didáticos reutilizáveis:
  - `HtmlDemo.astro`: painel com código, botão de cópia sem mudança de largura e preview interativo com escopo CSS isolado (`.demo-stage`).
  - `CodeCompare.astro`: grade de duas colunas comparando erro comum (`--status-bad`) vs. jeito certo (`--status-good`), com nota de impacto no DOM e acessibilidade.
  - `BrowserSupport.astro`: barra de compatibilidade com selo Baseline e chips para Chrome, Firefox, Safari e Edge em `tabular-nums`.
- Criação das lições `01-estrutura-e-semantica.mdx`, `02-formularios-e-validacao.mdx`, `03-dialog-popover-e-details.mdx` e `04-midia-e-performance.mdx`.

### Fase 2 — Polimento de Movimento e Teste de Resistência
- Aplicadas as regras de `animate`, `remove-animations` e `break-ui`.
- Implementada a busca local instantânea em `SearchDialog.astro` (`Ctrl+K` ou `/`), com filtro por título, descrição, tags, palavras-chave e headings, contagem pluralizada e navegação por teclado.
- Adicionado o modo de estresse dev-only (`?break=worst`) em `DocsLayout.astro`.

### Fase 3 — Acessibilidade, ARIA e Tabelas (`957d305`)
- Adicionadas `05-acessibilidade-e-aria.mdx` (árvore de acessibilidade, Primeira Regra do ARIA, `tabindex`, `:focus-visible`, `inert`, `skip-link` e `<output>`) e `06-tabelas-e-dados-estruturados.mdx` (`<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `<colgroup>`, `tabular-nums` e `.demo-table-wrap` com rolagem contida).

### Fase 4 — Rastreamento de Progresso e Retomada de Leitura (`6498b6e`)
- Criado `src/scripts/progress.ts` usando `localStorage` (`html-student:progress`) com `try/catch` seguro, normalização de schema e evento customizado `html-student:progress-changed`.
- Rastreamento silencioso da seção atual (`<h2>` / `<h3>`) via `IntersectionObserver` em `DocsLayout.astro`.
- Card de retomada em `index.astro` apontando direto para `/licoes/[slug]#[headingId]`.
- Barra de leitura de `2px` (`--accent`) no `Header.astro` controlada por `requestAnimationFrame`.
- Indicadores de conclusão/andamento e contador `X/10 concluídas` na `Sidebar.astro`.
- Botão tátil *"Marcar lição como concluída"* com `aria-pressed` em `[slug].astro`.
- `ProgressDialog.astro` com `<dialog>` nativo para exportar e restaurar progresso em JSON com validação contra `validSlugs`.
- Script inline anti-flicker em `DocsLayout.astro` hidratando o estado salvo antes da pintura inicial.

### Fase 5 — Fechamento dos 8 Módulos Principais (`703cd37`)
- Adicionadas `07-metadados-e-seo-tecnico.mdx` (ordem no `<head>`, `<link rel="canonical">`, favicons em SVG, Open Graph e `<script type="application/ld+json">`) e `08-templates-e-slots-nativos.mdx` (`<template>`, `content.cloneNode(true)`, `<slot>` e Declarative Shadow DOM com `shadowrootmode="open"`).
- Estendido `HtmlDemo.astro` com suporte a `previewHtml` e clonagem interativa de `<template>`.

### Fase 6 — Ponte JS, Cheatsheet e Hardening (`840284e`)
- Adicionadas `09-links-midia-e-microsemantica.mdx` (`<a>`, `<video>`/`<track>`, `<iframe>` com `sandbox` e `loading="lazy"`, `<dl>`, `<figure>`, `<blockquote>`, `<cite>`, `<time>`, `<data>`) e `10-scripts-e-ponte-html-js.mdx` (`defer`, `async`, `type="module"`, `importmap`, `data-*`, `hidden="until-found"`, `<fieldset>`/`<legend>` e `form="id"`).
- Criada `src/pages/cheatsheet.astro` (`/cheatsheet`) com 4 tabelas de referência sem alterar `lastLesson` no `localStorage`.
- Criado `public/_headers` configurando `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` e cache imutável (`max-age=31536000, immutable`) para `/_astro/*`.

### Refino Visual e Revisão Editorial (`7932268`, `92def96`, `e0b2bb7`)
- Substituição da cor de destaque azul por laranja cobre HTML5 (`--accent: #f07845`, `--accent-soft: rgba(240, 120, 69, 0.14)`, `--accent-border: rgba(240, 120, 69, 0.4)`) e ajuste de `--status-bad` para `#f25c6e`.
- Transições assimétricas mais rápidas na saída em `<dialog>`, `[popover]` e `.mobile-nav-dialog`, abertura suave de `<details>` via `::details-content`, animação `check-pop` e deslocamento de `3px` em `.resume-arrow`.
- Padronização terminológica preservando termos técnicos em inglês (`viewport`, `parser`, `DOM`, `LCP`, `CLS`, `landmark`, `Top Layer`, `fallback`, `Baseline`) com explicações naturais em `pt-BR`.

### Integração da Trilha, `/projetos`, `/faq`, Ponte JS e Auditoria `human-writing` (`4dfdce8`, `9da4dd3`)
- **Navegação unificada (`Header.astro`, `Sidebar.astro`, `DocsLayout.astro`)**: seletor segmentado `HTML | CSS | JS` (`https://html.mouro.dev`, `https://css.mouro.dev`, `https://js.mouro.dev`) e links `/projetos` e `/faq` visíveis no header em `>= 900px` e movidos para o drawer mobile/seção `"Referência"` abaixo de `900px`. Todos os links da trilha abrem na mesma aba.
- **Página `/faq` (`src/pages/faq.astro`)**: 6 perguntas em `<details class="faq-item">` independentes (primeira aberta por padrão) tratando sobre IA vs. fundamentos, cascatas de `<div>`, acessibilidade/teclado, SEO técnico/CLS/LCP, overlays nativos e uso da IA como tutora.
- **Página `/projetos` (`src/pages/projetos.astro`)**:
  - 4 desafios em HTML puro sem CSS/JS (Artigo técnico com JSON-LD e `<figure>`, FAQ/Modal com `<details name>` e `<dialog closedby>` + fallback nativo, Formulário acessível com validação nativa, e Tabela semântica com `<colgroup>` e `scope`).
  - Card **Projeto Contínuo (Etapa 1 de 3 — Estrutura HTML)** (*Gerenciador de Leituras*) com link na mesma aba para `https://css.mouro.dev/projetos`.
  - Checklists interativos (20 itens) com contadores `X/Y` em `tabular-nums`, botão `"Limpar marcações"` e persistência em `localStorage` (`html-student:projects-checklist`).
- **Ponte no Módulo 10 (`10-scripts-e-ponte-html-js.mdx`)**: card **"Próximo passo na trilha"** apontando para `https://js.mouro.dev` e `/projetos`.
- **Auditoria `human-writing` (`9da4dd3`)**: revisão de `/faq`, `/projetos`, `index.astro` e lições `05`, `06` e `10` removendo negritos mecânicos em listas, travessões intercalados, paralelismos negativos e regras de três artificiais.

---

## 5. Comandos, Verificações e Publicação

### Comandos locais

```bash
npm install
npm run dev      # servidor local em http://localhost:4321
npm run check    # lint e checagem de formatação com Biome
npm run format   # aplica correções automáticas do Biome
npm run build    # gera o build estático em dist/
```

No Windows em ambiente com restrição de escrita em `AppData\Roaming\astro`, o build deve ser executado com `ASTRO_TELEMETRY_DISABLED=1`:

```cmd
set ASTRO_TELEMETRY_DISABLED=1 && npm.cmd run build
```

### Validações executadas

- **Biome (`npm.cmd run check`)**: 27 arquivos verificados, 0 erros e 0 avisos após as últimas edições.
- **Astro build (`npm.cmd run build`)**: 14 páginas estáticas geradas em `dist/` (`/`, `/cheatsheet`, `/projetos`, `/faq` e 10 lições em `/licoes/*`).
- **QA no navegador**: validado em `1440×900`, `1024×768` e `375×812` com 0 erros de console, 0 falhas de rede e sem overflow horizontal.
- **Produção (`html-student.pages.dev`)**: rotas `/`, `/faq` (`/faq/`), `/projetos` e `/licoes/10-scripts-e-ponte-html-js` verificadas com retorno HTTP `200` no deploy `https://f6ac910c.html-student.pages.dev`.

### Publicação no Cloudflare Pages

```bash
npx wrangler pages deploy dist --project-name=html-student --branch=main
```
