import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const uiSrc = join(root, "packages/ui/src")
const CATEGORIES = [
  "Primitives",
  "Forms and inputs",
  "Navigation and search",
  "Overlays and feedback",
  "Data and product patterns",
]
const VENTURES = ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"]

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    category: { type: "string", default: "Primitives" },
    pattern: { type: "boolean", default: false },
    "used-by": { type: "string", default: VENTURES.join(",") },
    "dry-run": { type: "boolean", default: false },
  },
})

const name = positionals[0]
if (!name || !/^[A-Z][A-Za-z0-9]+$/.test(name)) {
  console.error('Usage: npm run new:component -- PascalName [--category "Forms and inputs"] [--pattern] [--used-by opening-radar,estate-comp]')
  process.exit(1)
}
if (!CATEGORIES.includes(values.category)) {
  console.error(`Unknown category "${values.category}". Use one of: ${CATEGORIES.join(", ")}`)
  process.exit(1)
}
const usedBy = values["used-by"].split(",").map((v) => v.trim())
const unknown = usedBy.filter((v) => !VENTURES.includes(v))
if (unknown.length) {
  console.error(`Unknown venture: ${unknown.join(", ")}`)
  process.exit(1)
}

const slug = name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
const group = values.pattern ? "patterns" : "components"
const dir = join(uiSrc, group, slug)
if (existsSync(dir)) {
  console.error(`${group}/${slug} already exists`)
  process.exit(1)
}

const files = {
  [`${slug}.tsx`]: `"use client"

import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { withClass } from "../../lib/cx"

export type ${name}Props = PartProps<"div"> & {
  tone?: "plain" | "accent"
}

export function ${name}({ tone = "plain", className, render, ...props }: ${name}Props) {
  return renderElement("div", { ...props, "data-tone": tone, className: withClass("pp-${slug}", className) }, render)
}
`,
  [`${slug}.css`]: `@layer components {
  .pp-${slug} {
    border: 1px solid var(--pp-hairline);
    border-radius: var(--pp-radius);
    background-color: var(--pp-surface);
    padding: 16px 18px;
    color: var(--pp-ink);
  }
  .pp-${slug}[data-tone="accent"] {
    background-color: var(--pp-accent);
    border-color: var(--pp-accent);
    color: var(--pp-accent-fg);
  }
}
`,
  [`${slug}.demo.tsx`]: `import { str, type DemoMeta, type DemoProps } from "../../demo"
import { ${name} } from "./${slug}"

export const meta: DemoMeta = {
  slug: "${slug}",
  name: "${name.replace(/([a-z0-9])([A-Z])/g, "$1 $2")}",
  category: "${values.category}",
  description: "Describe what a person does with it in one plain sentence.",
  usedBy: ${JSON.stringify(usedBy)},
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    tone: { type: "select", label: "Tone", options: ["plain", "accent"], default: "plain" },
  },
  code: (v) => \`<${name} tone="\${str(v, "tone", "plain")}">Casa Brava</${name}>\`,
}

export function Demo({ values }: DemoProps) {
  return <${name} tone={str(values, "tone", "plain") as "plain" | "accent"}>Casa Brava, filed Dec 16</${name}>
}

export function MatrixPreview() {
  return <${name}>Casa Brava</${name}>
}
`,
  [`${slug}.test.tsx`]: `import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { ${name} } from "./${slug}"

test("renders its content with its tone", () => {
  render(<${name} tone="accent">Casa Brava</${name}>)
  const el = screen.getByText("Casa Brava")
  expect(el).toHaveClass("pp-${slug}")
  expect(el).toHaveAttribute("data-tone", "accent")
})
`,
}

if (values["dry-run"]) {
  console.log(`Would create packages/ui/src/${group}/${slug}/ with ${Object.keys(files).join(", ")}`)
  process.exit(0)
}

await mkdir(dir, { recursive: true })
for (const [file, content] of Object.entries(files)) await writeFile(join(dir, file), content)

async function appendLine(path, line) {
  const current = await readFile(path, "utf8")
  if (current.includes(line)) return
  await writeFile(path, `${current.trimEnd()}\n${line}\n`)
}
await appendLine(join(uiSrc, "index.ts"), `export * from "./${group}/${slug}/${slug}"`)
await appendLine(join(uiSrc, "components.css"), `@import "./${group}/${slug}/${slug}.css";`)

execFileSync(process.execPath, [join(root, "scripts/generate-registry.mjs")], { stdio: "inherit" })
console.log(`Created ${group}/${slug}. Run npm run dev to see it in the Studio, then open a PR: merging to main redeploys designlibrary.points-playground.com.`)
