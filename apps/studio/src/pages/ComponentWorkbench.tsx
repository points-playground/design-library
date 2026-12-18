import { THEMES, type ThemeId } from "@pp/tokens"
import { Badge, Button, defaultValues, type DemoValues } from "@pp/ui"
import { Columns2, Square } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { LeftRail, RailDrawer } from "../chrome/LeftRail"
import { NavLink } from "../chrome/NavLink"
import { DEMOS, demoBySlug, type DiscoveredDemo } from "../registry/discover"
import { setView, type ViewMode } from "../router"
import { ControlsPanel } from "./ControlsPanel"
import { Inspector } from "./Inspector"

function Workbench({ demo, theme, view }: { demo: DiscoveredDemo; theme: ThemeId; view: ViewMode }) {
  const { meta, Demo } = demo
  const [values, setValues] = useState<DemoValues>(() => defaultValues(meta.controls))
  const canvasRef = useRef<HTMLElement>(null)

  useEffect(() => setValues(defaultValues(meta.controls)), [meta])

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-7 px-4 pt-6 pb-16 sm:px-8 sm:pt-8 xl:px-10">
      <RailDrawer current={meta.slug} />
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:gap-8">
        <div className="flex max-w-3xl flex-col gap-2">
          <p className="text-[13px] text-(--pp-ink-3)">{meta.category}</p>
          <h1 className="pp-display text-[30px] leading-[1.1] sm:text-[34px]">{meta.name}</h1>
          <p className="text-[15px] leading-[1.55] text-(--pp-ink-2)">{meta.description}</p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            {meta.usedBy.map((venture) => (
              <Badge key={venture} tone="neutral" shape="pill" size="sm">
                {venture}
              </Badge>
            ))}
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="shrink-0"
          onClick={() => setView(view === "compare" ? "single" : "compare")}
          aria-pressed={view === "compare"}
        >
          {view === "compare" ? <Square aria-hidden="true" /> : <Columns2 aria-hidden="true" />}
          <span>{view === "compare" ? "Show one theme" : "Compare all 4 themes"}</span>
        </Button>
      </div>

      <section
        ref={canvasRef}
        aria-label={`Live canvas for ${meta.name}`}
        className="min-w-0 rounded-(--pp-radius-lg) border border-(--pp-hairline) bg-white"
      >
        {view === "compare" ? (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[inherit] bg-(--pp-hairline) md:grid-cols-2">
            {THEMES.map((item) => (
              <div key={item.id} data-theme={item.id} className="flex min-w-0 flex-col gap-4 bg-white p-4 sm:p-7">
                <p className="flex items-center gap-2 text-[12.5px] text-(--pp-ink-3)">
                  <span aria-hidden="true" className="size-2.5 rounded-[3px] bg-(--pp-accent)" />
                  {item.name} for {item.product}
                </p>
                <div className="flex min-h-40 min-w-0 items-center justify-center *:max-w-full *:min-w-0">
                  <Demo values={values} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div data-theme={theme} className="flex min-h-72 items-center justify-center rounded-(--pp-radius-lg) p-4 sm:p-10">
            <div className="w-full max-w-full">
              <div className="flex justify-center *:max-w-full *:min-w-0">
                <Demo values={values} />
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
        <section aria-labelledby="controls-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 id="controls-heading" className="text-[15px] font-semibold text-(--pp-ink)">
              Controls
            </h2>
            {Object.keys(meta.controls ?? {}).length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setValues(defaultValues(meta.controls))}>
                Reset
              </Button>
            )}
          </div>
          <div className="rounded-(--pp-radius-lg) border border-(--pp-hairline) p-4 sm:p-5">
            <ControlsPanel
              controls={meta.controls ?? {}}
              values={values}
              onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
            />
          </div>
        </section>
        <section aria-labelledby="inspector-heading" className="flex min-w-0 flex-col gap-4">
          <h2 id="inspector-heading" className="text-[15px] font-semibold text-(--pp-ink)">
            Inspector
          </h2>
          <div className="min-w-0 rounded-(--pp-radius-lg) border border-(--pp-hairline) px-4 pt-2 pb-5 sm:px-5">
            <Inspector meta={meta} values={values} canvasRef={canvasRef} />
          </div>
        </section>
      </div>
    </div>
  )
}

function ComponentIndex({ theme }: { theme: ThemeId }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-6 px-4 pt-6 pb-16 sm:px-8 sm:pt-8 xl:px-10">
      <RailDrawer />
      <div className="flex max-w-3xl flex-col gap-2">
        <h1 className="pp-display text-[30px] leading-[1.1] sm:text-[34px]">Components</h1>
        <p className="text-[15px] leading-[1.55] text-(--pp-ink-2)">
          Every folder under <code className="pp-mono text-[13px]">packages/ui/src</code> with a{" "}
          <code className="pp-mono text-[13px]">.demo.tsx</code> file shows up here on its own. Pick one to play with its
          props, compare it across the four themes and read what an agent sees.
        </p>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-4">
        {DEMOS.map(({ meta, MatrixPreview }) => (
          <li key={meta.slug} className="flex flex-col overflow-hidden rounded-(--pp-radius-lg) border border-(--pp-hairline)">
            <div data-theme={theme} className="flex min-h-36 items-center justify-center overflow-hidden p-5">
              <div className="pointer-events-none w-full max-w-full origin-center scale-90" inert>
                <MatrixPreview />
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-(--pp-hairline-soft) px-3 py-2">
              <NavLink to={{ page: "components", slug: meta.slug }} className="-ml-2">
                {meta.name}
              </NavLink>
              <span className="truncate text-[12px] text-(--pp-ink-3)">{meta.category}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ComponentsPage({ slug, theme, view }: { slug?: string; theme: ThemeId; view: ViewMode }) {
  const demo = demoBySlug(slug)
  return (
    <div className="flex">
      <LeftRail current={demo?.meta.slug} />
      {demo ? <Workbench key={demo.meta.slug} demo={demo} theme={theme} view={view} /> : <ComponentIndex theme={theme} />}
    </div>
  )
}
