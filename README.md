# html-student

Guia de estudo e referência técnica sobre HTML moderno em português (pt-BR), estruturado para leitura rápida e testes diretos no navegador.

Produção: https://html.mouro.dev (Pages: https://html-student.pages.dev)

## Referências

- **web.dev / Learn HTML**: progressão didática e cobertura de padrões atuais.
- **MDN Web Docs (pt-BR)**: tags, atributos, categorias de conteúdo e comportamento no DOM.
- **HTMHell**: comparações entre marcação genérica e HTML semântico nativo.
- **Can I Use & Baseline**: versões mínimas de suporte por navegador.

## Stack

- **Astro (SSG)** com Content Collections em MDX (`src/content/lessons/*.mdx`).
- **CSS puro moderno** organizado em `@layer` (`tokens`, `base`, `layout`, `prose`, `components`) com variáveis semânticas, `clamp()`, Grid/Flexbox intrínsecos e nesting nativo.
- **HTML nativo e Vanilla JS mínimo** para busca local (`<dialog>` + `<search>`), cópia de código, posicionamento de `popover`, fallback de `closedby` e progresso de estudo em `localStorage` com exportação/restauração em JSON.
- **Biome** para formatação e lint.

## Conteúdo inicial

- `01` — Estrutura e Semântica (landmarks, categorias de conteúdo e `<search>`)
- `02` — Formulários e Validação Nativa (`<label>`, `inputmode`, `autocomplete` e `:user-invalid`)
- `03` — `<dialog>`, Popover API e `<details>` (`closedby`, Top Layer e `<details name>`)
- `04` — Mídia Responsiva e Performance (`<picture>`, `srcset`, `width`/`height`, `loading="lazy"` e `fetchpriority`)
- `05` — Acessibilidade, Foco e ARIA (Accessibility Tree, Primeira Regra do ARIA, `inert`, `skip-link` e `<output>`)
- `06` — Tabelas Semânticas e Dados Tabulares (`<caption>`, `scope`, `<colgroup>`, `tabular-nums` e rolagem contida)

Cada lição combina texto direto com três componentes reutilizáveis: `<HtmlDemo>` (código e preview ao vivo), `<CodeCompare>` ("Erro comum" vs. "Jeito certo") e `<BrowserSupport>` (selos de Baseline e versões).

## Executar localmente

```bash
npm install
npm run dev
```

Outros comandos:

```bash
npm run check   # lint e formatação com Biome
npm run build   # gera o site estático em dist/
```
