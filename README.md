# Discipliner — Landing page

Página de divulgação do [Discipliner](https://github.com/disciplinerr/discipliner),
publicada no **GitHub Pages**.

> Esta branch (`landing`) é **órfã**: contém apenas o projeto da landing, sem
> nenhum arquivo do app principal. Não faça merge dela com `master`/`develop`.

## Stack

- [Next.js 14](https://nextjs.org/) (Pages Router) com `output: 'export'` (site 100% estático)
- [styled-components](https://styled-components.com/) — um `styles.ts` por componente
- TypeScript

## Estrutura

```
src/
├── components/
│   └── <Componente>/
│       ├── index.tsx   # markup + lógica
│       └── styles.ts   # estilos do componente
├── config/site.ts      # links e constantes
├── pages/
│   ├── _app.tsx        # ThemeProvider + GlobalStyle
│   ├── _document.tsx    # SSR do styled-components no build
│   └── index.tsx       # composição das seções
└── styles/             # theme, GlobalStyle, tipagem do tema
```

## Desenvolvimento

```bash
nvm use            # Node 22
npm install
npm run dev        # http://localhost:3000
```

## Build estático

```bash
npm run build      # gera ./out
```

Em produção (CI), o `basePath` é injetado via `NEXT_PUBLIC_BASE_PATH=/discipliner`
porque o site é servido em `https://disciplinerr.github.io/discipliner/`.

## Deploy

Automático: todo push na branch `landing` dispara o workflow
`.github/workflows/deploy-pages.yml`, que builda e publica no GitHub Pages.

Pré-requisito (uma vez): **Settings → Pages → Source: GitHub Actions**.
