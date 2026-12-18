import { mkdir, readdir, writeFile } from "node:fs/promises"
import { dirname, join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { createServer } from "vite"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const uiSrc = join(root, "packages/ui/src")
const outputs = [join(root, "packages/ui/registry.json"), join(root, "apps/studio/public/registry.json")]
const VENTURES = new Set(["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"])
const CATEGORIES = new Set([
  "Primitives",
  "Forms and inputs",
  "Navigation and search",
  "Overlays and feedback",
  "Data and product patterns",
])

async function findDemos(dir) {
  const found = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) found.push(...(await findDemos(path)))
    else if (entry.name.endsWith(".demo.tsx")) found.push(path)
  }
  return found.sort()
}

function validate(file, mod) {
  const problems = []
  const { meta, Demo, MatrixPreview } = mod
  const folder = file.split(sep).at(-2)
  if (!meta) problems.push("missing meta export")
  if (typeof Demo !== "function") problems.push("missing Demo component")
  if (typeof MatrixPreview !== "function") problems.push("missing MatrixPreview component")
  if (meta) {
    if (meta.slug !== folder) problems.push(`slug "${meta.slug}" does not match folder "${folder}"`)
    if (!meta.name) problems.push("missing name")
    if (!CATEGORIES.has(meta.category)) problems.push(`unknown category "${meta.category}"`)
    if (!meta.description) problems.push("missing description")
    if (!Array.isArray(meta.usedBy) || meta.usedBy.length === 0) problems.push("usedBy is empty")
    for (const venture of meta.usedBy ?? []) if (!VENTURES.has(venture)) problems.push(`unknown venture "${venture}"`)
    if (!Array.isArray(meta.uiSdk) || !meta.uiSdk.every((entry) => entry.startsWith("@ui-sdk/")))
      problems.push("uiSdk must list @ui-sdk entries")
    if (typeof meta.code !== "function") problems.push("code must be a function of control values")
  }
  return problems
}

export async function buildRegistry() {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, ws: false },
    resolve: {
      alias: [
        { find: /^@pp\/tokens$/, replacement: join(root, "packages/tokens/src/index.ts") },
        { find: /^@pp\/ui$/, replacement: join(root, "packages/ui/src/index.ts") },
      ],
    },
    ssr: { noExternal: [/^@ui-sdk\//] },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  try {
    const files = await findDemos(uiSrc)
    const components = []
    const failures = []
    for (const file of files) {
      const mod = await server.ssrLoadModule(file)
      const problems = validate(file, mod)
      if (problems.length) {
        failures.push(`${relative(root, file)}: ${problems.join("; ")}`)
        continue
      }
      const { meta } = mod
      components.push({
        slug: meta.slug,
        name: meta.name,
        category: meta.category,
        description: meta.description,
        usedBy: [...meta.usedBy],
        uiSdk: [...meta.uiSdk],
        behaviors: [...(meta.behaviors ?? [])],
        source: relative(root, file).split(sep).join("/"),
      })
    }
    if (failures.length) throw new Error(`Invalid demo modules:\n${failures.join("\n")}`)
    components.sort((a, b) => a.slug.localeCompare(b.slug))
    return { count: components.length, components }
  } finally {
    await server.close()
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const registry = await buildRegistry()
  const json = `${JSON.stringify(registry, null, 2)}\n`
  for (const output of outputs) {
    await mkdir(dirname(output), { recursive: true })
    await writeFile(output, json)
  }
  console.log(`registry.json: ${registry.count} components`)
}
