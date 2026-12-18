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
npm run check:visual -- <screenshot dir>   # Playwright pass over apps/studio/dist at 1440, 768 and 390 wide
npm run sync:consumer -- <product dir>   # vendor private tarballs into a product repo
npm run new:component -- RateBadge --category "Data and product patterns" --used-by park-slip-maps
```

## Using it in a product

`@pp/ui` and `@pp/tokens` are private and not on the npm registry, so `npm install @pp/ui` will 404. Product repos vendor them as tarballs with stable names:

```sh
# from anywhere, pointing at the folder that holds the product's package.json
node /home/einar/Development/design-library/scripts/sync-to-consumer.mjs ../opening-radar/web
# writes vendor/design-library/pp-tokens.tgz, pp-ui.tgz and VERSION.json (sha, builtAt, componentsCount)
```

The product's `package.json` points at them once:

```json
"@pp/tokens": "file:./vendor/design-library/pp-tokens.tgz",
"@pp/ui": "file:./vendor/design-library/pp-ui.tgz"
```

Commit `vendor/design-library/` and the lockfile, so `npm ci` in CI or an isolated Docker build never asks the public registry for `@pp/*`. To upgrade, rerun the script and `npm install` (add `--install` to have the script do it). `@pp/ui` lists `@pp/tokens`, `react` and `react-dom` as peer dependencies; `@ui-sdk/core`, `@ui-sdk/react` and `lucide-react` come from the public registry. Both packages ship ESM with `.d.ts` types, so `import { Button } from "@pp/ui"` resolves with `moduleResolution` set to `bundler` or `node16`.

Then wire up the CSS once, in the global stylesheet of an app that already uses Tailwind v4:

```css
@import "@ui-sdk/core/layer.css";
@import "tailwindcss";
@import "@pp/tokens/themes.css";
@import "@pp/ui/components.css";
```

Set `data-theme="<theme id>"` once on `<body>` and import components from `@pp/ui`.

## Deploy

`Dockerfile` builds the Studio and serves it from `nginxinc/nginx-unprivileged` as user 101 on port 3000, with `/healthz`, a disallow-all `/robots.txt` and `X-Robots-Tag: noindex` on every response.
