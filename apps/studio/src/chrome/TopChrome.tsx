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
    <header className="sticky top-0 z-30 border-b border-(--pp-hairline) bg-white">
      <div className="flex h-15 items-center gap-6 px-6">
        <NavLink to={{ page: "overview" }} variant="ghost" className="-ml-2">
          <span aria-hidden="true" className="size-3.5 rounded-[4px] bg-(--pp-accent)" />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-(--pp-ink)">Design Library</span>
        </NavLink>
        <nav aria-label="Studio sections" className="flex items-center gap-0.5">
          {SECTIONS.map((section) => (
            <NavLink key={section.match} to={section.route} current={route.page === section.match}>
              {section.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto">
          <CommandPalette commands={commands} placeholder="Search components, pages and themes" />
        </div>
      </div>
      <div className="flex h-13 items-center gap-4 border-t border-(--pp-hairline-soft) px-6">
        <SegmentedControl
          aria-label="Theme"
          size="sm"
          items={THEMES.map((item) => ({ value: item.id, label: item.product }))}
          value={theme}
          onValueChange={(value) => setTheme(value as ThemeId)}
        />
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
        <p className="ml-auto truncate text-[13px] text-(--pp-ink-3)">
          <span className="font-medium text-(--pp-ink)">{active.name}</span>
          <span className="px-2 text-(--pp-hairline)" aria-hidden="true">|</span>
          {active.summary}
        </p>
      </div>
    </header>
  )
}
