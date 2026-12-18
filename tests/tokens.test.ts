import { readFileSync } from "node:fs"
import { join } from "node:path"
import { THEMES, THEME_IDS, contrastRatio, formatOklch } from "@pp/tokens"
import { describe, expect, test } from "vitest"

const css = readFileSync(join(__dirname, "../packages/tokens/src/themes.css"), "utf8")

function block(selector: string) {
  const start = css.indexOf(`${selector} {`)
  const end = css.indexOf("\n}", start)
  return css.slice(start, end)
}

function vars(text: string) {
  return Object.fromEntries([...text.matchAll(/--pp-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1], m[2]]))
}

const base = vars(block("[data-theme]"))
const resolved = Object.fromEntries(
  THEME_IDS.map((id) => [id, { ...base, ...vars(block(`[data-theme="${id}"]`)) } as Record<string, string>]),
)

const TEXT_PAIRS: [string, string][] = [
  ["ink", "bg"],
  ["ink-2", "bg"],
  ["ink-3", "bg"],
  ["ink-2", "muted"],
  ["ink-3", "muted"],
  ["ink", "tint"],
  ["accent-fg", "accent"],
  ["accent-fg", "accent-hover"],
  ["cta-fg", "cta"],
  ["cta-fg", "cta-hover"],
  ["secondary-fg", "secondary"],
  ["highlight-ink", "bg"],
  ["positive", "positive-wash"],
  ["positive", "bg"],
  ["band-fg", "band-bg"],
  ["nav-fg", "nav-bg"],
  ["nav-muted", "nav-bg"],
  ["accent-ink", "bg"],
  ["accent-ink", "selected-bg"],
  ["dark-fg", "dark-bg"],
  ["dark-muted", "dark-bg"],
  ["dark-muted", "dark-raised"],
  ["on-dark-cta-fg", "on-dark-cta"],
  ["on-dark-cta-fg", "on-dark-cta-hover"],
]

const EDGE_PAIRS: [string, string][] = [
  ["control-border", "bg"],
  ["focus", "bg"],
  ["on-dark-cta", "dark-bg"],
]

describe.each(THEME_IDS)("%s tokens", (id) => {
  const theme = resolved[id]

  test.each(TEXT_PAIRS)("text %s on %s is at least 4.5:1", (fg, bg) => {
    expect(theme[fg], `--pp-${fg}`).toBeDefined()
    expect(theme[bg], `--pp-${bg}`).toBeDefined()
    expect(contrastRatio(theme[fg], theme[bg])).toBeGreaterThanOrEqual(4.5)
  })

  test.each(EDGE_PAIRS)("edge %s on %s is at least 3:1", (fg, bg) => {
    expect(contrastRatio(theme[fg], theme[bg])).toBeGreaterThanOrEqual(3)
  })

  test("grounds on pure white", () => {
    expect(theme.bg.toLowerCase()).toBe("#ffffff")
    expect(theme.surface.toLowerCase()).toBe("#ffffff")
  })
})

describe("theme metadata", () => {
  test("has the four Pa6 themes in order", () => {
    expect(THEME_IDS).toEqual(["bistro-burgundy", "forge-ochre", "aegean-coral", "racing-claret"])
  })

  test.each(THEMES.flatMap((theme) => theme.swatches.filter((s) => s.textOn).map((s) => [theme.id, s.name, s.hex, s.textOn!])))(
    "%s %s keeps its text readable",
    (_theme, _name, hex, textOn) => {
      expect(contrastRatio(textOn, hex)).toBeGreaterThanOrEqual(4.5)
    },
  )

  test("matches the accent in its stylesheet", () => {
    for (const theme of THEMES) expect(resolved[theme.id].accent.toLowerCase()).toBe(theme.accent.toLowerCase())
  })

  test("formats OKLCH like the Pa6 token bands", () => {
    expect(formatOklch("#FFFFFF")).toBe("oklch(100.0% 0.000 0)")
    expect(formatOklch("#7E1D39")).toMatch(/^oklch\(40\.\d% 0\.13\d \d+\)$/)
  })

  test("never uses banned display fonts", () => {
    for (const theme of THEMES) {
      expect(Object.values(theme.fonts).join(" ")).not.toMatch(/\b(Inter|Bricolage|Fraunces)\b/)
    }
  })
})
