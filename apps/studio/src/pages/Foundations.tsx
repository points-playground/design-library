import { THEMES, contrastRatio, formatOklch, type Swatch, type Theme } from "@pp/tokens"
import { Badge, Separator } from "@pp/ui"

function ContrastBadge({ swatch }: { swatch: Swatch }) {
  if (swatch.textOn) {
    const ratio = contrastRatio(swatch.textOn, swatch.hex)
    return (
      <Badge tone={ratio >= 4.5 ? "positive" : "neutral"} size="sm" mono>
        {`Text ${ratio.toFixed(1)}:1 ${ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "fails"}`}
      </Badge>
    )
  }
  if (swatch.role === "hairline") {
    return (
      <Badge tone="neutral" size="sm">
        Decorative
      </Badge>
    )
  }
  const ratio = contrastRatio(swatch.hex, "#FFFFFF")
  return (
    <Badge tone={ratio >= 3 ? "positive" : "neutral"} size="sm" mono>
      {`Edge ${ratio.toFixed(1)}:1 ${ratio >= 3 ? "UI" : "fails"}`}
    </Badge>
  )
}

function ThemeFoundations({ theme }: { theme: Theme }) {
  return (
    <section
      data-theme={theme.id}
      aria-labelledby={`foundation-${theme.id}`}
      className="flex flex-col gap-8 rounded-(--pp-radius-lg) border border-(--pp-hairline) p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <div className="flex flex-col gap-1.5">
          <h2 id={`foundation-${theme.id}`} className="pp-display text-[26px] leading-tight sm:text-[30px]">
            {theme.name} on crisp white
          </h2>
          <p className="max-w-2xl text-[15px] text-(--pp-ink-2)">{theme.summary}</p>
        </div>
        <Badge tone="neutral" shape="pill">
          {theme.venture}
        </Badge>
      </div>

      <ul aria-label={`${theme.name} swatches`} className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
        {theme.swatches.map((swatch) => (
          <li key={swatch.name} className="flex flex-col gap-2">
            <div
              className="flex h-20 items-end rounded-(--pp-radius) border border-(--pp-hairline) p-2.5"
              style={{ backgroundColor: swatch.hex, color: swatch.textOn }}
            >
              {swatch.textOn && <span className="text-[13px] font-semibold">Aa</span>}
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-semibold text-(--pp-ink)">{swatch.name}</span>
              <span className="pp-mono text-[12px] text-(--pp-ink-3)">{swatch.hex}</span>
              <span className="pp-mono text-[12px] text-(--pp-ink-3)">{formatOklch(swatch.hex)}</span>
              <span className="text-[12.5px] text-(--pp-ink-2)">{swatch.usage}</span>
            </div>
            <div>
              <ContrastBadge swatch={swatch} />
            </div>
          </li>
        ))}
      </ul>

      <Separator />

      <div className="grid grid-cols-1 items-center gap-x-10 gap-y-3 sm:grid-cols-[auto_1fr]">
        <span aria-hidden="true" className="pp-display text-[96px] leading-none text-(--pp-accent)">
          Aa
        </span>
        <div className="flex flex-col gap-2">
          <p className="pp-display text-[26px] leading-tight">{theme.fonts.note}</p>
          <p className="text-[16px] leading-[1.6] text-(--pp-ink-2)">
            {theme.product} body copy is set in {theme.fonts.body}. It reads at 15 to 17px with a line height near 1.55.
          </p>
          <p className="pp-mono text-[14px] break-words text-(--pp-ink) sm:text-[15px]">
            {theme.fonts.mono} $29,150 (512) 555-0143 MB-1184207
          </p>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h3 className="text-[15px] font-semibold">Radii</h3>
          <div className="flex flex-wrap items-end gap-4">
            {[
              ["Small", "var(--pp-radius-sm)"],
              ["Control", "var(--pp-radius)"],
              ["Card", "var(--pp-radius-lg)"],
              ["Pill", "var(--pp-radius-pill)"],
            ].map(([label, radius]) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="size-16 border border-(--pp-control-border) bg-(--pp-muted)" style={{ borderRadius: radius }} />
                <span className="text-[12.5px] text-(--pp-ink-3)">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-[15px] font-semibold">Hairlines and edges</h3>
          <div className="flex flex-col gap-3 text-[13px] text-(--pp-ink-2)">
            <div className="flex items-center gap-3">
              <span className="h-px w-24 bg-(--pp-hairline)" /> Hairline divider, decorative
            </div>
            <div className="flex items-center gap-3">
              <span className="h-px w-24 bg-(--pp-hairline-soft)" /> Soft row rule
            </div>
            <div className="flex items-center gap-3">
              <span className="h-px w-24 bg-(--pp-control-border)" /> Control edge, 3:1 or better
            </div>
            <div className="flex items-center gap-3">
              <span className="h-3 w-24 rounded-[3px] border-2 border-(--pp-highlight-border)" /> Highlight outline
            </div>
          </div>
        </div>
      </div>

      <ul className="flex flex-col gap-1.5 text-[14px] text-(--pp-ink-2)">
        {theme.motif.map((line) => (
          <li key={line} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-(--pp-accent)" />
            {line}
          </li>
        ))}
      </ul>
    </section>
  )
}

const INSTALL = `// package.json: every push to main publishes release v0.1.<N> on GitHub
"@pp/tokens": "https://github.com/points-playground/design-library/releases/download/v0.1.<N>/pp-tokens.tgz",
"@pp/ui": "https://github.com/points-playground/design-library/releases/download/v0.1.<N>/pp-ui.tgz"

npm install   # plain HTTPS, no git or tokens, works in node:22-alpine
# newest tag: github.com/points-playground/design-library/releases
# "latest" in place of v0.1.<N> always points at main, for quick tries only`

const GLOBAL_CSS = `/* app/globals.css, with Tailwind v4 already set up */
@import "@ui-sdk/core/layer.css";
@import "tailwindcss";
@import "@pp/tokens/themes.css";
@import "@pp/ui/components.css";`

const USAGE = `// app/layout.tsx in opening-radar
<html lang="en">
  <body data-theme="bistro-burgundy">{children}</body>
</html>

// any page
import { Button, SelectableTable, Drawer } from "@pp/ui"`

const NEW_COMPONENT = `npm run new:component -- RateBadge --category "Data and product patterns" --used-by park-slip-maps
# packages/ui/src/components/rate-badge/ gets rate-badge.tsx, .css, .demo.tsx, .test.tsx
# index.ts and components.css gain one line each, registry.json is regenerated
npm test && npm run typecheck
git switch -c feat/rate-badge && git push   # open a PR
# merging to main rebuilds the Docker image and designlibrary.points-playground.com lists it`

export function Foundations() {
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pt-8 pb-20 sm:px-10 sm:pt-10">
      <div className="flex max-w-3xl flex-col gap-3">
        <h1 className="pp-display text-[34px] leading-[1.08] sm:text-[40px]">Foundations</h1>
        <p className="text-[16px] leading-[1.6] text-(--pp-ink-2)">
          Swatches with their hex, OKLCH and measured WCAG contrast, the loaded type of each theme, and the radii and lines
          every component reads from <code className="pp-mono text-[13.5px]">@pp/tokens</code>. All four grounds are pure
          #FFFFFF.
        </p>
      </div>
      {THEMES.map((theme) => (
        <ThemeFoundations key={theme.id} theme={theme} />
      ))}
      <section aria-labelledby="integration" className="flex min-w-0 flex-col gap-5 rounded-(--pp-radius-lg) border border-(--pp-hairline) p-5 sm:p-8">
        <h2 id="integration" className="pp-display text-[26px] sm:text-[30px]">
          Using it in a product repo
        </h2>
        <ol className="flex flex-col gap-6">
          {[
            ["Install the release tarballs", INSTALL],
            ["Import the layer, tokens and components into the global stylesheet", GLOBAL_CSS],
            ["Choose the product's theme once and import components from the barrel", USAGE],
            ["Add a component and ship it to the Studio", NEW_COMPONENT],
          ].map(([title, code], index) => (
            <li key={title} className="flex min-w-0 flex-col gap-2">
              <h3 className="text-[15px] font-semibold">
                {index + 1}. {title}
              </h3>
              <pre className="studio-code rounded-(--pp-radius) border border-(--pp-hairline) bg-(--pp-muted) p-4">
                <code>{code}</code>
              </pre>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
