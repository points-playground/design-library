import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, test } from "vitest"

// accent-deep is ochre in forge-ochre, so text on it must follow --pp-accent-fg, never a hard-coded white.
const SRC = join(__dirname, "../packages/ui/src")
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]))

const rules = walk(SRC)
  .filter((f) => f.endsWith(".css"))
  .flatMap((f) => [...readFileSync(f, "utf8").matchAll(/([^{}]+)\{([^{}]*background-color:\s*var\(--pp-accent-deep\)[^{}]*)\}/g)].map((m) => ({ f, sel: m[1]!.trim(), body: m[2]! })))

describe("text on accent-deep", () => {
  test("finds accent-deep surfaces", () => {
    expect(rules.length).toBeGreaterThan(0)
  })

  test.each(rules.map((r) => [r.sel, r.body]))("%s does not hard-code white text", (_sel, body) => {
    expect(body).not.toMatch(/(^|[^-])color:\s*(#fff\b|#ffffff\b|white\b|rgb\(255 255 255)/i)
  })

  test("deep callout text follows accent-fg", () => {
    const css = readFileSync(join(SRC, "patterns/callout-panel/callout-panel.css"), "utf8")
    expect(css).toMatch(/\[data-tone="deep"\] \{[^}]*color: var\(--pp-accent-fg\);/)
    expect(css).not.toMatch(/\[data-tone="deep"\][^{]*\{[^}]*rgb\(255 255 255/)
  })
})
