import { THEMES, type ThemeId } from "@pp/tokens"
import { CommandPalette, SegmentedControl } from "@pp/ui"
import { useMemo } from "react"
import { DEMOS } from "../registry/discover"
import { COMPOSITIONS } from "../compositions"
import { navigate, setTheme, setView, type Route, type ViewMode } from "../router"
import { NavLink } from "./NavLink"

const SECTIONS: { label: string; route: Route; match: Route["page"] }[] = [
  { label: "Overview", route: { page: "overview" }, match: "overview" },
  { label: "Foundations", route: { page: "foundations" }, match: "foundations" },
  { label: "Components", route: { page: "components" }, match: "components" },
  { label: "Theme matrix", route: { page: "matrix" }, match: "matrix" },
  { label: "Compositions", route: { page: "compositions" }, match: "compositions" },
]

export function TopChrome({ route, theme, view }: { route: Route; theme: ThemeId; view: ViewMode }) {
  const commands = useMemo(
    () => [
      ...SECTIONS.map((section) => ({
        value: `page:${section.match}`,
        label: section.label,
        group: "Pages",
        onSelect: () => navigate(section.route),
      })),
      ...DEMOS.map((demo) => ({
        value: `component:${demo.meta.slug}`,
        label: demo.meta.name,
        group: demo.meta.category,
        keywords: [demo.meta.slug, ...demo.meta.usedBy],
        onSelect: () => navigate({ page: "components", slug: demo.meta.slug }),
      })),
      ...COMPOSITIONS.map((composition) => ({
        value: `composition:${composition.id}`,
        label: `${composition.product} composition`,
        group: "Compositions",
        onSelect: () => navigate({ page: "compositions", id: composition.id }),
      })),
      ...THEMES.map((item) => ({
        value: `theme:${item.id}`,
        label: `Use the ${item.name} theme`,
        group: "Themes",
        keywords: [item.product, item.venture],
        onSelect: () => setTheme(item.id),
      })),
    ],
    [],
  )

  const active = THEMES.find((item) => item.id === theme) ?? THEMES[0]

  return (
    <header className="border-b border-(--pp-hairline) bg-white lg:sticky lg:top-0 lg:z-30">
      <div className="flex flex-wrap items-center gap-x-6 px-4 sm:px-6 lg:h-15 lg:flex-nowrap">
        <div className="flex h-14 items-center lg:h-auto">
          <NavLink to={{ page: "overview" }} variant="ghost" className="-ml-2">
            <span aria-hidden="true" className="size-3.5 rounded-[4px] bg-(--pp-accent)" />
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-(--pp-ink)">Design Library</span>
          </NavLink>
        </div>
        <div className="ml-auto lg:order-last">
          <CommandPalette
            className="studio-search"
            commands={commands}
            placeholder="Search components, pages and themes"
          />
        </div>
        <nav
          aria-label="Studio sections"
          className="studio-scroll-row -mx-4 flex w-[calc(100%+2rem)] items-center gap-0.5 px-4 pb-2 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 lg:mx-0 lg:w-auto lg:p-0"
        >
          {SECTIONS.map((section) => (
            <NavLink key={section.match} to={section.route} current={route.page === section.match} className="shrink-0">
              {section.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="studio-scroll-row flex h-13 items-center gap-3 border-t border-(--pp-hairline-soft) px-4 sm:gap-4 sm:px-6">
        <div className="shrink-0">
          <SegmentedControl
            aria-label="Theme"
            size="sm"
            items={THEMES.map((item) => ({ value: item.id, label: item.product }))}
            value={theme}
            onValueChange={(value) => setTheme(value as ThemeId)}
          />
        </div>
        <div className="shrink-0">
          <SegmentedControl
            aria-label="View"
            size="sm"
            items={[
              { value: "single", label: "Single theme" },
              { value: "compare", label: "Compare all 4" },
            ]}
            value={view}
            onValueChange={(value) => setView(value as ViewMode)}
          />
        </div>
        <p className="ml-auto hidden min-w-0 truncate text-[13px] text-(--pp-ink-3) xl:block">
          <span className="font-medium text-(--pp-ink)">{active.name}</span>
          <span className="px-2 text-(--pp-hairline)" aria-hidden="true">|</span>
          {active.summary}
        </p>
      </div>
    </header>
  )
}
