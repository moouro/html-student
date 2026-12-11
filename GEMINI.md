# html-student

Guia de estudo e documentação técnica sobre HTML moderno em português (pt-BR), estruturado para leitura rápida e experimentação direta no navegador.

## Referências do projeto

- **web.dev/learn/html**: progressão didática dos módulos e cobertura de padrões modernos.
- **MDN Web Docs (pt-BR)**: definição de tags, atributos, categorias de conteúdo e comportamento no DOM.
- **HTMHell**: comparações entre marcação genérica ou inacessível e HTML semântico nativo.
- **Can I Use**: indicação objetiva de suporte por navegador e status Baseline para recursos recentes.
- **Linear Docs e aiforui.dev/skills**: referência visual de interface escura de baixo ruído, hierarquia tipográfica clara e separação discreta entre painéis.

## Estratégia de execução

### Fase 1: base funcional e conteúdo inicial (concluída)
Definida a direção visual, registradas as decisões neste arquivo e estruturado o site em Astro com tokens CSS, layout de 3 colunas, busca local, três componentes didáticos reutilizáveis e as quatro primeiras lições completas.

### Fase 2: polimento e teste de resistência (concluída)
- **Micro-interações (`animate` + `remove-animations`)**: entrada de `<dialog>` em `.demo-stage` via `@starting-style` (`scale(0.96)` + `opacity: 0`, `180ms var(--ease-out)`), entrada lateral do drawer mobile com `--ease-drawer` (`240ms`), rotação de chevron em `<details>` (`160ms var(--ease-out)`), feedback de cópia (`"Copiado!"` com `data-state="copied"` e `min-width: 88px`), abertura instantânea sem animação na busca (`Ctrl+K` / `/`) e preservação de fades de opacidade sob `prefers-reduced-motion: reduce`.
- **Resiliência e breakpoints (`break-ui`)**: grade responsiva validada em `360px` (mobile estreito), `768px` (tablet com drawer lateral), `1024px` (2 colunas) e `1440px` (3 colunas), `overflow-wrap: anywhere` em títulos e `<code>` inline, `SearchDialog` com contagem pluralizada e rodapé de atalhos, e toggle dev-only `?break=worst` (`import.meta.env.DEV`, excluído de `dist/`).

### Fase 3: expansão de conteúdo (concluída)
- Adicionadas as lições `05-acessibilidade-e-aria.mdx` (Accessibility Tree, Primeira Regra do ARIA, foco com `tabindex` e `:focus-visible`, `inert`, `skip-link` e regiões vivas com `<output>`) e `06-tabelas-e-dados-estruturados.mdx` (`<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `<colgroup>`, `tabular-nums` e `.demo-table-wrap` com rolagem contida).
- Atualizados `Sidebar.astro`, `HtmlDemo.astro` e `src/styles/components.css` com suporte interativo a `inert`, `<output>` e tabelas responsivas sem scroll horizontal na página.
- Validado em desktop (`1440×900`) e mobile (`375×812`) com 0 erros de console e 0 falhas de rede.

### Fase 4: progresso de estudo e retomada de leitura (concluída)
- Criado o gerenciador centralizado `src/scripts/progress.ts` usando `localStorage` (`html-student:progress`) com fallback seguro, rastreamento de seção via `IntersectionObserver`, exportação e validação de backup em JSON.
- Adicionados card de retomada na Home (`index.astro`), barra de progresso de leitura de `2px` no `Header.astro`, indicadores de conclusão/andamento e contador `X/6 concluídas` na `Sidebar.astro`, botão tátil de conclusão no rodapé de `[slug].astro` e `<dialog>` nativo de backup/restauração (`ProgressDialog.astro`), com hidratação inline anti-flicker em `DocsLayout.astro`.
- Validado fluxo completo (retomada, reload, conclusão, exportar/restaurar JSON e mobile `375×812`) com 0 erros de console e 0 falhas de rede.

### Fase 5: fechamento da trilha principal (concluída)
- Adicionadas as lições `07-metadados-e-seo-tecnico.mdx` (ordem no `<head>`, meta tags essenciais, URL canônica, favicons em SVG, Open Graph e JSON-LD) e `08-templates-e-slots-nativos.mdx` (`<template>` inerte, clonagem via `content.cloneNode(true)`, `<slot>` e Declarative Shadow DOM com `shadowrootmode="open"`).
- Atualizados `Sidebar.astro` (removido bloco de módulos futuros, exibindo os 8 módulos completos e contador `X/8 concluídas`), `HtmlDemo.astro` (prop opcional `previewHtml` e clonagem interativa de `<template>`) e `src/styles/components.css`.
- Validado em desktop (`1440×900`) e mobile (`375×812`) com 0 erros de console e 0 falhas de rede.

### Fase 6: fechamento com ponte para JS, cheatsheet e hardening (concluída)
- Adicionadas as lições `09-links-midia-e-microsemantica.mdx` (`<a>`, `<video>`/`<track>`, `<iframe>` com `sandbox` e `loading="lazy"`, `<dl>`, `<figure>`/`<blockquote>`/`<cite>`, `<time>`, `<data>`) e `10-scripts-e-ponte-html-js.mdx` (`defer`, `async`, `type="module"`, `importmap`, `data-*`, `hidden="until-found"`, `<fieldset>`/`<legend>` e `form="id"`).
- Criados `src/pages/cheatsheet.astro` (`/cheatsheet` com 4 tabelas de consulta rápida sem sobrescrever `lastLesson`) e `public/_headers` (hardening HTTP e cache imutável em `/_astro/*` no Cloudflare Pages), com link na seção `"Referência"` da `Sidebar.astro`.
- Validado em desktop (`1440×900`) e mobile (`375×812`) com 0 erros de console e 0 falhas de rede.

### Refino visual e micro-interações HTML5 (concluído)
- Atualizada a cor de destaque para laranja cobre (`#f07845`) com `--status-bad` ajustado para `#f25c6e`, mantendo fundo grafite neutro (`#0b0c0e` / `#111317`) e SVG `demo-hero-wide.svg` alinhado.
- Adicionadas saídas simétricas mais rápidas que a entrada em `<dialog>`, `[popover]` e `.mobile-nav-dialog`, abertura suave de `<details>` via `::details-content` + `interpolate-size: allow-keywords`, micro-feedback `check-pop` ao concluir lições e deslocamento de `3px` na seta `→` do card de retomada em hover desktop (mantendo a busca `Ctrl+K` em `0ms`).

### Integração da trilha Front-end, `/projetos`, `/faq` e ponte no Módulo 10 (concluída)
- Adicionado seletor segmentado `HTML | CSS | JS` (`https://html.mouro.dev`, `https://css.mouro.dev`, `https://js.mouro.dev`) e links `/projetos` e `/faq` em `Header.astro` (`>= 900px`) e no drawer mobile/seção `"Referência"` da `Sidebar.astro`, abrindo na mesma aba sem sobrescrever `lastLesson`.
- Criada `src/pages/faq.astro` (`/faq`) com itens `<details>` independentes (primeira pergunta aberta por padrão) abordando HTML na era da IA, cascatas de `<div>`, acessibilidade, SEO e uso da IA como tutora.
- Criada `src/pages/projetos.astro` (`/projetos`) com 4 desafios em HTML puro e o card **Projeto Contínuo (Etapa 1 de 3 — Estrutura HTML)** (*Gerenciador de Leituras*, CTA para `https://css.mouro.dev/projetos`), além de checklists nativos persistidos em `localStorage` (`html-student:projects-checklist`).
- Adicionado card de próximo passo no final de `10-scripts-e-ponte-html-js.mdx` apontando para `https://js.mouro.dev`.
- Validado em `1440×900`, `1024×768` e `375×812` com 0 erros de console e 0 falhas de rede.

### Alternador de tema (claro/escuro), consistência e auditoria de movimento (concluído)
- Adicionado bloco `:root[data-theme="light"]` em `src/styles/tokens.css` (`#f7f7f8` / `#ffffff` / `#eef0f3` com `--accent: #f07845` preservado), mantendo o tema escuro como padrão inicial (nunca automático).
- Adicionado botão `#theme-toggle-btn` em `Header.astro` e script inline anti-flicker em `DocsLayout.astro` persistindo `'light' | 'dark'` em `localStorage` (`html-student:theme`) e sincronizando `meta[name="color-scheme"]` e `meta[name="theme-color"]`.
- Escopado `& pre.astro-code` em `prose.css` para preservar blocos Shiki escuros no tema claro sem afetar `.demo-pre` e `.compare-pre`, protegido `.support-link:hover` em `@media (hover: hover) and (pointer: fine)`, ajustado header em `<= 420px`, saída mais rápida em `::details-content` (`160ms / 140ms`) e `.resume-card:active` em `prefers-reduced-motion: reduce`.

### Repositório e publicação
- **GitHub**: https://github.com/moouro/html-student (`main`)
- **Domínio de produção**: https://html.mouro.dev
- **Cloudflare Pages**: https://html-student.pages.dev (deploy inicial em https://d50e5baf.html-student.pages.dev)

### Manutenção contínua
- Trilha completa com 10 módulos, `/cheatsheet`, `/projetos` e `/faq` no ar e integrada com `css.mouro.dev` e `js.mouro.dev`. Novas revisões entram em `src/content/lessons/` e são republicadas via `dist/` no Cloudflare Pages.

## Stack técnica e restrições

- **Framework**: Astro em modo estático (SSG) com Content Collections em MDX (`src/content/lessons/*.mdx`) para importar componentes Astro dentro das lições sem acoplar runtime pesado.
- **Estilização**: CSS puro moderno em `src/styles/` com `@layer`, variáveis semânticas, `clamp()`, Grid e Flexbox intrínsecos e nesting nativo. Tailwind CSS não faz parte do projeto.
- **Interatividade**: recursos nativos do HTML (`<dialog>`, `<details>`, `popover`) combinados com Vanilla JS mínimo para busca, cópia de código e estados auxiliares.
- **Qualidade de código**: formatação e lint padronizados com Biome (`biome.json`).

## Direção visual e design engineering

As decisões de interface seguem a filosofia da skill `emil-design-eng`: superfícies contidas, feedback imediato em ações do usuário e ausência de animação onde ela atrapalha a velocidade.

### Paleta dark mode técnica

Evita preto puro (`#000`) e branco puro (`#fff`) para reduzir fadiga visual durante leitura prolongada.

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg-canvas` | `#0b0c0e` | Fundo principal da página |
| `--bg-surface` | `#111317` | Sidebar, cartões e blocos de código |
| `--bg-elevated` | `#171a20` | Área de preview, cabeçalhos de painel e popovers |
| `--bg-subtle` | `rgba(255, 255, 255, 0.04)` | Fundo de hover em itens de lista e navegação |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Divisórias entre colunas e contornos padrão |
| `--border-strong` | `rgba(255, 255, 255, 0.15)` | Estado hover de controles, foco e bordas destacadas |
| `--text-primary` | `#eceef2` | Títulos e texto corrido |
| `--text-secondary` | `#9ba1ae` | Subtítulos, descrições e links inativos |
| `--text-muted` | `#6c7382` | Metadados, versões de navegador e rótulos de apoio |
| `--accent` | `#f07845` | Links ativos, indicadores de foco e destaque técnico (laranja HTML5) |
| `--accent-soft` | `rgba(240, 120, 69, 0.14)` | Realce de seleção e fundo de item ativo |
| `--accent-border` | `rgba(240, 120, 69, 0.4)` | Borda de foco/destaque e botões primários |
| `--status-bad` | `#f25c6e` | Marcador de erro comum (`rgba(242, 92, 110, 0.12)` no fundo) |
| `--status-good` | `#5fd38d` | Marcador de jeito certo e Baseline (`rgba(95, 211, 141, 0.12)` no fundo) |
| `--status-warn` | `#e6b450` | Alerta de suporte parcial (`rgba(230, 180, 80, 0.12)` no fundo) |

### Superfícies, bordas e sombras

- Contornos usam bordas de `1px` semitransparentes para separar planos sem depender de sombras pesadas.
- Painéis elevados recebem apenas uma linha interna sutil no topo (`inset 0 1px 0 rgba(255, 255, 255, 0.05)`).
- Sombras externas (`0 8px 24px rgba(0, 0, 0, 0.35)`) ficam restritas a camadas flutuantes como `<dialog>` e `popover`.
- Gradientes decorativos e brilhos neon são proibidos.

### Tipografia e escala fluida

- Fonte de leitura: `Inter` com fallback `system-ui, -apple-system, sans-serif`.
- Fonte de código: `JetBrains Mono` com fallback `ui-monospace, SFMono-Regular, monospace`.
- `h1`: `clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem)` com `letter-spacing: -0.02em` e `line-height: 1.2`.
- `h2`: `clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)` com `letter-spacing: -0.015em`.
- Corpo de texto: `1rem` com `line-height: 1.65`.
- Código: `0.875rem` com `line-height: 1.6`.
- Números de versão, contadores de linhas e índices usam `font-variant-numeric: tabular-nums`.

### Estrutura de layout em 3 colunas

- **Desktop amplo (`>= 1200px`)**: grade com sidebar esquerda sticky (`256px`), coluna central fluida (`minmax(0, 1fr)`) e sumário direito sticky (`220px`). O texto corrido da lição fica limitado a `68ch`, enquanto `<HtmlDemo>` e `<CodeCompare>` podem expandir até `84ch`.
- **Tablet (`768px` a `1199px`)**: mantém sidebar esquerda e coluna central; o sumário passa para um bloco recolhível no topo do artigo.
- **Mobile (`< 768px`)**: barra superior fixa e compacta com gatilho para abrir a navegação lateral dentro de um `<dialog>` nativo.

### Regras de movimento e resiliência

- Ações disparadas por teclado, como abrir ou fechar a busca via `Ctrl+K` ou `/`, ocorrem sem animação.
- Botões respondem ao clique com `transform: scale(0.97)` no `:active` e `transition: transform 160ms var(--ease-out)`.
- Curvas padronizadas: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` e `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`. É proibido usar `ease-in`, `transition: all` ou entradas a partir de `scale(0)`.
- Popovers e menus ancorados entram a partir de `scale(0.95)` com `opacity: 0` via `@starting-style` e `transform-origin` no gatilho; modais `<dialog>` mantêm origem centralizada.
- Efeitos de hover ficam restritos a `@media (hover: hover) and (pointer: fine)`.
- Sob `@media (prefers-reduced-motion: reduce)`, movimentos de posição e escala são removidos, mantendo apenas transições suaves de opacidade quando ajudarem na compreensão de estado.
- Regras defensivas de layout para evitar quebras: `min-width: 0` em colunas flex e grid de texto, `overflow-wrap: anywhere` em URLs e trechos inline longos, e `flex-shrink: 0` com `white-space: nowrap` em selos e ícones.

## Componentes didáticos

1. **`<HtmlDemo>`**: painel em duas áreas (lado a lado em larguras maiores e empilhado no mobile) contendo código HTML com botão de cópia — cuja confirmação de texto não altera a largura do botão — e área de preview ao vivo com escopo CSS isolado para evitar vazamento de estilos da documentação.
2. **`<CodeCompare>`**: grade comparativa de duas colunas inspirada no HTMHell, opondo "Erro comum" (`--status-bad`) a "Jeito certo" (`--status-good`), seguida de uma nota objetiva sobre o impacto na árvore de acessibilidade, no teclado e no DOM.
3. **`<BrowserSupport>`**: faixa compacta posicionada no cabeçalho da lição ou junto a recursos específicos, exibindo o selo Baseline (por exemplo `Baseline 2024`, `Suporte amplo` ou `Suporte parcial`) e chips discretos para Chrome, Firefox, Safari e Edge com versão mínima em `tabular-nums` e link de referência opcional para Can I Use ou MDN.

## Diretrizes editoriais

Todo texto do site segue a skill `human-writing`: português técnico direto (pt-BR), voz ativa, frases curtas, zero emojis decorativos, zero clichês de IA ou inflação de importância, e exemplos de código fiéis ao comportamento real dos navegadores.

## Estrutura de pastas planejada

```text
html-student/
├── GEMINI.md
├── astro.config.mjs
├── biome.json
├── package.json
└── src/
    ├── components/
    │   ├── docs/
    │   │   ├── BrowserSupport.astro
    │   │   ├── CodeCompare.astro
    │   │   └── HtmlDemo.astro
    │   └── layout/
    │       ├── Header.astro
    │       ├── SearchDialog.astro
    │       ├── Sidebar.astro
    │       └── TableOfContents.astro
    ├── content/
    │   ├── config.ts
    │   └── lessons/
    │       ├── 01-estrutura-e-semantica.mdx
    │       ├── 02-formularios-e-validacao.mdx
    │       ├── 03-dialog-popover-e-details.mdx
    │       └── 04-midia-e-performance.mdx
    ├── layouts/
    │   └── DocsLayout.astro
    ├── pages/
    │   ├── index.astro
    │   └── licoes/
    │       └── [slug].astro
    └── styles/
        ├── base.css
        ├── components.css
        ├── layout.css
        ├── prose.css
        └── tokens.css
```

## Roadmap de lições

### Fase 1 (iniciais)
- `01-estrutura-e-semantica.mdx`: landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<search>`), hierarquia de títulos e categorias de conteúdo.
- `02-formularios-e-validacao.mdx`: tipos de `<input>`, `inputmode`, `autocomplete`, associação explícita de `<label>`, validação nativa e mensagens acessíveis.
- `03-dialog-popover-e-details.mdx`: modais nativos com `<dialog>`, Popover API (`popover`, `popovertarget`) e acordeões exclusivos com `<details name>`.
- `04-midia-e-performance.mdx`: seleção de formato e resolução com `<picture>` e `srcset`, dimensões explícitas contra CLS, `loading="lazy"` e `fetchpriority`.

### Fase 3 (concluída)
- `05-acessibilidade-e-aria.mdx`: árvore de acessibilidade, Primeira Regra do ARIA, gerenciamento de foco, `inert`, `skip-link` e regiões vivas (`aria-live` / `<output>`).
- `06-tabelas-e-dados-estruturados.mdx`: `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `<colgroup>`, `tabular-nums` e rolagem responsiva contida.

### Fase 5 (concluída)
- `07-metadados-e-seo-tecnico.mdx`: ordem do `<head>`, meta tags essenciais, `<link rel="canonical">`, favicons em SVG, Open Graph e JSON-LD.
- `08-templates-e-slots-nativos.mdx`: `<template>`, clonagem via `content.cloneNode(true)`, `<slot>` e Declarative Shadow DOM (`shadowrootmode="open"`).

### Fase 6 (concluída)
- `09-links-midia-e-microsemantica.mdx`: links (`download`, `rel="noopener"`), `<video>`/`<track>`, `<iframe>` com `sandbox` e micro-semântica (`<dl>`, `<figure>`, `<blockquote>`, `<time>`, `<data>`).
- `10-scripts-e-ponte-html-js.mdx`: `defer`, `async`, `type="module"`, `importmap`, `data-*`, `hidden="until-found"`, `<fieldset>`/`<legend>` e `form="id"`.
- `/cheatsheet`: consulta rápida condensada em 4 tabelas responsivas.
