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
npm run pack:packages      # private tarballs in packs/ for product repos
npm run new:component -- RateBadge --category "Data and product patterns" --used-by park-slip-maps
```

## Using it in a product

`@pp/ui` and `@pp/tokens` are private. They are not published to the npm registry, so `npm install @pp/ui` will 404. Install them from tarballs built in this repo:

```sh
# in design-library
npm ci
npm run pack:packages      # writes packs/pp-tokens-0.1.0.tgz and packs/pp-ui-0.1.0.tgz

# in the product repo (for example opening-radar)
mkdir -p vendor && cp ../design-library/packs/*.tgz vendor/
npm install ./vendor/pp-tokens-0.1.0.tgz ./vendor/pp-ui-0.1.0.tgz react react-dom
```

Commit `vendor/*.tgz` so CI installs the same build. To upgrade, rerun `npm run pack:packages`, copy the new tarballs and reinstall. The public dependencies (`@ui-sdk/core`, `@ui-sdk/react`, `lucide-react`) come from the npm registry as usual. Both packages ship built ESM with `.d.ts` types, so TypeScript resolves `import { Button } from "@pp/ui"` with `moduleResolution` set to `bundler` or `node16`.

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
