# Design Library (@pp/ui)

Shared multi-theme component library built on Vercel UI SDK (`@ui-sdk/core` + `@ui-sdk/react`) with a live interactive Studio.

- `packages/tokens` (`@pp/tokens`): the four Pa6 themes (`bistro-burgundy`, `forge-ochre`, `aegean-coral`, `racing-claret`) as CSS variables plus typed swatches and contrast helpers.
- `packages/ui` (`@pp/ui`): components, product patterns and `definePrimitive` behaviors. Every folder ships a `.demo.tsx` that the Studio discovers on its own.
- `apps/studio`: the Studio served at designlibrary.points-playground.com.

## Commands

```sh
npm ci
npm run dev                # Studio on localhost
npm run typecheck
npm test                   # vitest, including tests/anti-slop.test.ts
npm run build              # tokens, ui, registry.json, Studio
npm run check:visual -- <screenshot dir>   # Playwright pass over apps/studio/dist
npm run new:component -- RateBadge --category "Data and product patterns" --used-by park-slip-maps
```

## Using it in a product

```css
@import "@ui-sdk/core/layer.css";
@import "tailwindcss";
@import "@pp/tokens/themes.css";
@import "@pp/ui/components.css";
```

Set `data-theme="<theme id>"` once on `<body>` and import components from `@pp/ui`.

## Deploy

`Dockerfile` builds the Studio and serves it from `nginxinc/nginx-unprivileged` as user 101 on port 3000, with `/healthz`, a disallow-all `/robots.txt` and `X-Robots-Tag: noindex` on every response.
