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
npm run new:component -- RateBadge --category "Data and product patterns" --used-by park-slip-maps
```

## Using it in a product

Every push to `main` runs `.github/workflows/publish-packages.yml`: typecheck, tests and build, then it publishes an immutable GitHub Release `v0.1.<run number>` with `pp-tokens.tgz`, `pp-ui.tgz` and `pp-release.json` (sha, build time, component list), and moves the rolling `latest` release to the same files. The packages are not on the npm registry; products install the release tarballs over plain HTTPS, which works in `node:22-alpine` without git or tokens.

Pin a versioned release in the product's `package.json` (newest tag at [Releases](https://github.com/points-playground/design-library/releases)):

```json
"@pp/tokens": "https://github.com/points-playground/design-library/releases/download/v0.1.<N>/pp-tokens.tgz",
"@pp/ui": "https://github.com/points-playground/design-library/releases/download/v0.1.<N>/pp-ui.tgz"
```

then `npm install` and commit the lockfile. For a quick try, `latest` works in the same URLs (`.../releases/download/latest/pp-ui.tgz`), but its bytes change on every push, so a lockfile pinned to it fails `npm ci` after the next release; pin `v0.1.<N>` in anything that ships. `@pp/ui` lists `@pp/tokens`, `react` and `react-dom` as peer dependencies, so `npm ci` never asks the registry for `@pp/*`; `@ui-sdk/core`, `@ui-sdk/react` and `lucide-react` come from the public registry. Both packages ship ESM with `.d.ts` types (`moduleResolution` `bundler` or `node16`).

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
