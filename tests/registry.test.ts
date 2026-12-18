import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { DEMO_CATEGORIES, type DemoModule } from "@pp/ui"
import { THEMES } from "@pp/tokens"
import { describe, expect, test } from "vitest"

const ROOT = join(__dirname, "..")
const UI = join(ROOT, "packages/ui/src")
const modules = import.meta.glob<DemoModule>("../packages/ui/src/**/*.demo.tsx", { eager: true })
const registry = JSON.parse(readFileSync(join(ROOT, "packages/ui/registry.json"), "utf8"))
const studioRegistry = JSON.parse(readFileSync(join(ROOT, "apps/studio/public/registry.json"), "utf8"))
const ventures = new Set(THEMES.map((theme) => theme.venture))

function demoFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? demoFiles(path) : name.endsWith(".demo.tsx") ? [path] : []
  })
}

const files = demoFiles(UI).map((path) => relative(ROOT, path))
const entries = Object.entries(modules).map(([path, mod]) => ({ path: path.replace(/^\.\.\//, ""), mod }))

describe("auto-discovery", () => {
  test("finds every demo file on disk through import.meta.glob", () => {
    expect(entries.map((entry) => entry.path).sort()).toEqual([...files].sort())
    expect(entries.length).toBeGreaterThanOrEqual(24)
  })

  test.each(entries.map((entry) => [entry.path, entry.mod] as const))("%s exports valid metadata", (path, mod) => {
    const folder = path.split("/").at(-2)
    expect(mod.meta.slug).toBe(folder)
    expect(mod.meta.name.length).toBeGreaterThan(1)
    expect(DEMO_CATEGORIES).toContain(mod.meta.category)
    expect(mod.meta.description.length).toBeGreaterThan(20)
    expect(mod.meta.usedBy.length).toBeGreaterThan(0)
    for (const venture of mod.meta.usedBy) expect(ventures.has(venture)).toBe(true)
    expect(mod.meta.uiSdk.length).toBeGreaterThan(0)
    for (const entry of mod.meta.uiSdk) expect(entry).toMatch(/^@ui-sdk\/(core|react)(\/[\w-]+)?$/)
    expect(typeof mod.Demo).toBe("function")
    expect(typeof mod.MatrixPreview).toBe("function")
    const values = Object.fromEntries(Object.entries(mod.meta.controls ?? {}).map(([key, spec]) => [key, spec.default]))
    expect(mod.meta.code(values)).toContain("<")
  })

  test("slugs are unique", () => {
    const slugs = entries.map((entry) => entry.mod.meta.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  test("registry.json matches the discovered modules", () => {
    const discovered = entries
      .map(({ path, mod }) => ({
        slug: mod.meta.slug,
        name: mod.meta.name,
        category: mod.meta.category,
        description: mod.meta.description,
        usedBy: [...mod.meta.usedBy],
        uiSdk: [...mod.meta.uiSdk],
        behaviors: [...(mod.meta.behaviors ?? [])],
        source: path,
      }))
      .sort((a, b) => a.slug.localeCompare(b.slug))
    expect(registry).toEqual({ count: discovered.length, components: discovered })
    expect(studioRegistry).toEqual(registry)
  })

  test("every component folder is exported and styled", () => {
    const index = readFileSync(join(UI, "index.ts"), "utf8")
    const css = readFileSync(join(UI, "components.css"), "utf8")
    for (const file of files) {
      const dir = file.replace("packages/ui/src/", "").split("/").slice(0, -1).join("/")
      const slug = dir.split("/").at(-1)
      expect(index, `${dir} missing from index.ts`).toContain(`"./${dir}/${slug}"`)
      expect(css, `${dir} css missing from components.css`).toContain(`"./${dir}/${slug}.css"`)
    }
  })

  test("has at least three definePrimitive behaviors", () => {
    const primitives = readdirSync(join(UI, "primitives")).filter((name) => name.endsWith(".ts") && !name.includes(".test."))
    const defined = primitives.filter((name) => readFileSync(join(UI, "primitives", name), "utf8").includes("definePrimitive("))
    expect(defined.length).toBeGreaterThanOrEqual(3)
  })
})
