import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..")
const dist = join(root, "apps/studio/dist")
const outDir = process.argv[2] ?? join(root, "test-results/visual")
mkdirSync(outDir, { recursive: true })

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost")
  let path = normalize(join(dist, decodeURIComponent(url.pathname)))
  if (!path.startsWith(dist)) return res.writeHead(403).end()
  if (!existsSync(path) || statSync(path).isDirectory()) path = join(dist, "index.html")
  res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" })
  createReadStream(path).pipe(res)
})
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve))
const base = `http://127.0.0.1:${server.address().port}`

const THEMES = [
  ["bistro-burgundy", "Opening Radar"],
  ["forge-ochre", "Iron Sniper"],
  ["aegean-coral", "Slipmap"],
  ["racing-claret", "Estate Comp"],
]

const problems = []
const checks = []
const shots = []
let browser

function check(name, ok, detail = "") {
  checks.push({ name, ok })
  if (!ok) problems.push(`check failed: ${name}${detail ? ` (${detail})` : ""}`)
}

function luminance([r, g, b]) {
  const f = (c) => {
    const v = c / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const rgb = (css) => css.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number)

try {
  browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.type() === "warning") problems.push(`console ${msg.type()}: ${msg.text()}`)
  })
  const inflight = new Set()
  page.on("request", (request) => inflight.add(request))
  page.on("requestfinished", (request) => inflight.delete(request))
  page.on("requestfailed", (request) => inflight.delete(request))
  page.on("pageerror", (error) => problems.push(`page error: ${error.message}`))
  page.on("requestfailed", (request) => problems.push(`request failed on ${page.url()}: ${request.url()} ${request.failure()?.errorText}`))
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`HTTP ${response.status()}: ${response.url()}`)
  })

  const shot = async (name, options = {}) => {
    if (options.fullPage) await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(350)
    const path = join(outDir, `${name}.png`)
    await page.screenshot({ path, ...options })
    shots.push(path)
  }
  const go = async (path) => {
    await page.waitForLoadState("networkidle")
    await page.waitForTimeout(300)
    for (let i = 0; inflight.size && i < 50; i++) await page.waitForTimeout(100)
    await page.goto(`${base}${path}`, { waitUntil: "networkidle" })
    await page.evaluate(() => document.fonts.ready)
  }

  await go("/?theme=bistro-burgundy")
  const fonts = await page.evaluate(async () => {
    const families = ["DM Sans", "IBM Plex Mono", "Archivo", "JetBrains Mono", "Manrope", "Newsreader", "Source Sans 3"]
    await Promise.all(families.map((family) => document.fonts.load(`16px "${family}"`)))
    return families.map((family) => [family, document.fonts.check(`16px "${family}"`)])
  })
  for (const [family, loaded] of fonts) check(`font ${family} loads`, loaded)

  for (const [theme] of THEMES) {
    await go(`/?theme=${theme}`)
    await shot(`01-overview-${theme}`, { fullPage: true })
  }

  await go("/components/button?theme=bistro-burgundy")
  for (const [theme, product] of THEMES) {
    await page.getByRole("radio", { name: product, exact: true }).click()
    await page.waitForFunction((id) => document.querySelector("[data-theme]")?.getAttribute("data-theme") === id, theme)
    check(`theme ${theme} persists in the URL`, page.url().includes(`theme=${theme}`))
    const stored = await page.evaluate(() => localStorage.getItem("pp-design-library-theme"))
    check(`theme ${theme} persists in localStorage`, stored === theme)
    const colors = await page
      .getByRole("region", { name: /Live canvas/ })
      .getByRole("button")
      .first()
      .evaluate((el) => [getComputedStyle(el).color, getComputedStyle(el).backgroundColor])
    const measured = ratio(rgb(colors[0]), rgb(colors[1]))
    check(`primary button text contrast in ${theme} >= 4.5 (${measured.toFixed(2)})`, measured >= 4.5)
    await shot(`02-workbench-button-${theme}`)
  }

  await go("/components/selectable-table?theme=forge-ochre")
  await shot("03-workbench-selectable-table-forge-ochre", { fullPage: true })
  await page.getByRole("radio", { name: "Compare all 4" }).click()
  await page.waitForURL(/view=compare/)
  check("compare view shows four theme wrappers", (await page.locator("section[aria-label^='Live canvas'] [data-theme]").count()) === 4)
  await shot("04-compare-all-4-selectable-table", { fullPage: true })
  await page.getByRole("radio", { name: "Single theme" }).click()

  await go("/components/filter-bar?theme=bistro-burgundy")
  await page.getByRole("button", { name: "Refresh snapshot" }).click()
  const snapshotText = await page.getByLabel("Agent snapshot").innerText()
  check("inspector snapshot lists the filter bar", snapshotText.includes('"component": "filter-bar"'), snapshotText.slice(0, 200))
  await page.getByRole("button", { name: "Refresh snapshot" }).evaluate((el) => el.scrollIntoView({ block: "center" }))
  await shot("05-inspector-filter-bar")

  await page.keyboard.press("Control+k")
  const palette = page.getByRole("dialog")
  await palette.waitFor({ state: "visible" })
  await page.keyboard.type("drawer")
  await shot("06-command-palette")
  await page.keyboard.press("Enter")
  await page.waitForURL(/\/components\/drawer/)
  check("command palette navigates to Drawer", page.url().includes("/components/drawer"))

  await go("/foundations?theme=aegean-coral")
  await shot("07-foundations", { fullPage: true })
  await go("/matrix?theme=bistro-burgundy")
  await shot("08-theme-matrix", { fullPage: true })

  await go("/compositions/opening-radar")
  await shot("10-opening-radar", { fullPage: true })
  const filings = page.getByRole("grid", { name: "New openings" })
  await filings.getByRole("gridcell", { name: /Little Ember Pizza/ }).first().click()
  check(
    "selecting a filing syncs the owner profile",
    await page.getByRole("complementary", { name: "Owner profile for Jordan Pike" }).isVisible(),
  )
  await page.getByRole("button", { name: "Houston", exact: true }).click()
  check("Houston filter adds Houston filings", await filings.getByText("Smoke and Salt").isVisible())
  await page.getByRole("button", { name: "Open full profile" }).click()
  const drawer = page.getByRole("dialog")
  await drawer.waitFor({ state: "visible" })
  await page.waitForTimeout(600)
  const drawerBox = await drawer.boundingBox()
  check("drawer is pinned to the right edge", !!drawerBox && Math.abs(drawerBox.x + drawerBox.width - 1440) < 2, JSON.stringify(drawerBox))
  await shot("11-opening-radar-drawer")
  await page.keyboard.press("Escape")
  await drawer.waitFor({ state: "hidden" })

  await go("/compositions/iron-sniper")
  await shot("12-iron-sniper", { fullPage: true })
  const machines = page.getByRole("grid", { name: "Machines ranked by spread" })
  await page.getByRole("button", { name: "Under 3,500 hrs", exact: true }).click()
  await machines.getByRole("gridcell", { name: /2021 Takeuchi TL8/ }).first().click()
  check(
    "selecting a machine syncs the detail panel",
    await page.getByRole("complementary", { name: "Selected machine" }).getByRole("heading", { name: "2021 Takeuchi TL8" }).isVisible(),
  )
  await page.getByRole("button", { name: "Closing in 48 hours", exact: true }).click()
  await shot("13-iron-sniper-filtered", { fullPage: true })

  await go("/compositions/park-slip-maps")
  await shot("14-slipmap", { fullPage: true })
  const calendar = page.getByRole("grid", { name: /February 2027/ })
  await calendar.getByRole("gridcell", { name: /February 22, 2027/ }).click()
  await calendar.getByRole("gridcell", { name: /February 24, 2027/ }).click()
  check("calendar range updates the booking card", await page.getByRole("heading", { name: /a night, 3 nights/ }).isVisible())
  await calendar.scrollIntoViewIfNeeded()
  await shot("15-slipmap-calendar")
  await page.getByRole("radio", { name: "Season" }).click()
  await page.getByRole("listbox", { name: "February nights for Slip 42" }).waitFor()
  await shot("16-slipmap-season-grid")

  await go("/compositions/estate-comp")
  await shot("17-estate-comp", { fullPage: true })
  await page.getByRole("button", { name: "Send the settlement" }).click()
  const confirm = page.getByRole("dialog", { name: /Send the settlement/ })
  await confirm.waitFor({ state: "visible" })
  await page.waitForTimeout(400)
  const box = await confirm.boundingBox()
  check("settlement dialog is centered", !!box && Math.abs(box.x + box.width / 2 - 720) < 4 && Math.abs(box.y + box.height / 2 - 450) < 4, JSON.stringify(box))
  await shot("18-estate-comp-dialog")
  await confirm.getByRole("button", { name: "Keep reviewing" }).click()
  await confirm.waitFor({ state: "hidden" })
  check("settlement dialog closes on Keep reviewing", !(await confirm.isVisible()))
} catch (error) {
  problems.push(`script error: ${error.stack ?? error}`)
} finally {
  await browser?.close()
  await new Promise((resolve) => server.close(resolve))
}

console.log(`checks passed: ${checks.filter((c) => c.ok).length}/${checks.length}`)
console.log(`screenshots: ${shots.length} in ${outDir}`)
if (problems.length) {
  console.log(`problems (${problems.length}):\n${problems.map((p) => `  ${p}`).join("\n")}`)
  process.exit(1)
}
console.log("0 console errors, 0 page errors, 0 failed requests")
