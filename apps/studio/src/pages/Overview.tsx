import { THEMES, type ThemeId } from "@pp/tokens"
import { Badge, Button } from "@pp/ui"
import { NavLink } from "../chrome/NavLink"
import { DEMOS, groupDemos } from "../registry/discover"
import { navigate, setTheme } from "../router"

export function Overview({ theme }: { theme: ThemeId }) {
  const groups = groupDemos("all")
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-5 pt-10 pb-20 sm:px-10 sm:pt-12">
      <section aria-labelledby="overview-title" className="flex max-w-3xl flex-col gap-4">
        <h1 id="overview-title" className="pp-display text-[34px] leading-[1.08] text-balance sm:text-[44px] lg:text-[52px] lg:leading-[1.04]">
          Shared components for every Points&nbsp;Playground product.
        </h1>
        <p className="text-[16px] leading-[1.6] text-pretty text-(--pp-ink-2) sm:text-[17px]">
          <code className="pp-mono text-[14px]">@pp/tokens</code> holds the four approved Pa6 themes and{" "}
          <code className="pp-mono text-[14px]">@pp/ui</code> holds the components, each one a thin skin over Vercel UI SDK
          behavior. Opening Radar, Iron Sniper, Slipmap and Estate Comp install both and pick a theme with one attribute.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={() => navigate({ page: "components" })}>Browse {DEMOS.length} components</Button>
          <Button variant="secondary" onClick={() => navigate({ page: "compositions" })}>
            See the four products
          </Button>
        </div>
      </section>

      <section aria-labelledby="themes-title" className="flex flex-col gap-5">
        <h2 id="themes-title" className="pp-display text-[26px]">
          Four themes on crisp white
        </h2>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {THEMES.map((item) => (
            <li
              key={item.id}
              data-theme={item.id}
              className="flex flex-col overflow-hidden rounded-(--pp-radius-lg) border border-(--pp-hairline)"
            >
              <div aria-hidden="true" className="h-1.5 bg-(--pp-accent)" />
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="pp-display text-[24px] leading-tight">{item.product}</h3>
                  <span className="text-[13px] text-(--pp-ink-3)">{item.name}</span>
                </div>
                <p className="text-[14.5px] leading-[1.55] text-(--pp-ink-2)">{item.summary}</p>
                <div className="flex gap-1.5" aria-label={`${item.name} swatches`} role="img">
                  {item.swatches.map((swatch) => (
                    <span
                      key={swatch.hex + swatch.name}
                      className="h-7 flex-1 rounded-[5px] border border-(--pp-hairline)"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
                <p className="text-[13px] text-(--pp-ink-3)">
                  {item.fonts.display === item.fonts.body ? item.fonts.display : `${item.fonts.display} and ${item.fonts.body}`}{" "}
                  with {item.fonts.mono}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                  <Button
                    size="sm"
                    variant={theme === item.id ? "secondary" : "primary"}
                    aria-pressed={theme === item.id}
                    onClick={() => setTheme(item.id)}
                  >
                    {theme === item.id ? "Active theme" : `Use ${item.name}`}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => navigate({ page: "compositions", id: item.venture })}
                  >
                    Open {item.product}
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="index-title" className="flex flex-col gap-5">
        <h2 id="index-title" className="pp-display text-[26px]">
          What is in the library
        </h2>
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {groups.map((group) => (
            <div key={group.category} className="flex flex-col gap-2">
              <h3 className="flex items-center gap-2 text-[13.5px] font-semibold text-(--pp-ink)">
                {group.category}
                <Badge tone="neutral" size="sm" mono>
                  {group.demos.length}
                </Badge>
              </h3>
              <ul className="flex flex-col">
                {group.demos.map((demo) => (
                  <li key={demo.meta.slug}>
                    <NavLink to={{ page: "components", slug: demo.meta.slug }} className="studio-rail-link">
                      {demo.meta.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
