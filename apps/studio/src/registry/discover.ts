import { DEMO_CATEGORIES, type DemoCategory, type DemoModule } from "@pp/ui"
import type { Venture } from "@pp/tokens"

const modules = import.meta.glob<DemoModule>("../../../../packages/ui/src/**/*.demo.tsx", { eager: true })

export interface DiscoveredDemo extends DemoModule {
  source: string
}

export const DEMOS: readonly DiscoveredDemo[] = Object.entries(modules)
  .map(([path, mod]) => ({ ...mod, source: path.replace(/^(\.\.\/)+/, "") }))
  .filter((demo) => demo.meta && demo.Demo && demo.MatrixPreview)
  .sort((a, b) => a.meta.name.localeCompare(b.meta.name))

export function demoBySlug(slug: string | undefined) {
  return DEMOS.find((demo) => demo.meta.slug === slug)
}

export function groupDemos(venture: Venture | "all", query = "") {
  const needle = query.trim().toLowerCase()
  const visible = DEMOS.filter(
    (demo) =>
      (venture === "all" || demo.meta.usedBy.includes(venture)) &&
      (!needle ||
        demo.meta.name.toLowerCase().includes(needle) ||
        demo.meta.description.toLowerCase().includes(needle)),
  )
  return DEMO_CATEGORIES.map((category: DemoCategory) => ({
    category,
    demos: visible.filter((demo) => demo.meta.category === category),
  })).filter((group) => group.demos.length > 0)
}
