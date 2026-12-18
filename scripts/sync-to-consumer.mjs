#!/usr/bin/env node
// Builds @pp/tokens and @pp/ui and drops them into a product repo as stable tarballs:
//   node scripts/sync-to-consumer.mjs <consumer-package-dir> [--install]
// The consumer depends on them with
//   "@pp/tokens": "file:./vendor/design-library/pp-tokens.tgz"
//   "@pp/ui": "file:./vendor/design-library/pp-ui.tgz"
// so Docker and CI installs never ask the public registry for @pp/*.
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)
const target = args.find((arg) => !arg.startsWith("--"))
const install = args.includes("--install")

if (!target) {
  console.error("Usage: node scripts/sync-to-consumer.mjs <consumer-package-dir> [--install]")
  process.exit(2)
}
const consumer = resolve(target)
if (!existsSync(join(consumer, "package.json"))) {
  console.error(`No package.json in ${consumer}. Point this at the folder that owns the app's package.json.`)
  process.exit(2)
}

const run = (cmd, cmdArgs, cwd = root) => execFileSync(cmd, cmdArgs, { cwd, stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" })

console.log("Building @pp/tokens and @pp/ui")
run("npm", ["run", "build", "--workspace=@pp/tokens"])
run("npm", ["run", "build", "--workspace=@pp/ui"])

const outDir = join(consumer, "vendor/design-library")
mkdirSync(outDir, { recursive: true })
const staging = mkdtempSync(join(tmpdir(), "pp-pack-"))
try {
  for (const [workspace, file] of [
    ["@pp/tokens", "pp-tokens.tgz"],
    ["@pp/ui", "pp-ui.tgz"],
  ]) {
    const [packed] = JSON.parse(run("npm", ["pack", `--workspace=${workspace}`, "--json", "--pack-destination", staging]))
    renameSync(join(staging, packed.filename), join(outDir, file))
    console.log(`  ${relative(process.cwd(), join(outDir, file))}  ${packed.entryCount} files, ${(packed.size / 1024).toFixed(1)} kB`)
  }
} finally {
  rmSync(staging, { recursive: true, force: true })
}

const sha = run("git", ["rev-parse", "HEAD"]).trim()
const dirty = run("git", ["status", "--porcelain", "--", "packages"]).trim().length > 0
const registry = JSON.parse(readFileSync(join(root, "packages/ui/registry.json"), "utf8"))
const version = {
  sha,
  dirty,
  builtAt: new Date().toISOString(),
  componentsCount: registry.count ?? registry.components?.length ?? 0,
  components: (registry.components ?? []).map((component) => component.name),
}
writeFileSync(join(outDir, "VERSION.json"), `${JSON.stringify(version, null, 2)}\n`)
console.log(`  VERSION.json  ${sha.slice(0, 7)}${dirty ? " plus uncommitted package changes" : ""}, ${version.componentsCount} components`)

if (install) {
  console.log("Installing in the consumer")
  execFileSync(
    "npm",
    ["install", "--no-audit", "--no-fund", "@pp/tokens@file:./vendor/design-library/pp-tokens.tgz", "@pp/ui@file:./vendor/design-library/pp-ui.tgz"],
    { cwd: consumer, stdio: "inherit" },
  )
} else {
  console.log("Next, in the consumer: npm install (refreshes the lockfile integrity for the new tarballs)")
}
