import { createReadStream, existsSync, mkdirSync, readdirSync, statSync } from "node:fs"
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
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base })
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
    await page.waitForTimeout(400)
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

  // Theme switching from the Overview cards survives a reload, with and without ?theme= in the URL.
  await go("/?theme=bistro-burgundy")
  await page.getByRole("button", { name: "Use Forge Ochre" }).click()
  await page.waitForFunction(() => document.querySelector("[data-theme]")?.getAttribute("data-theme") === "forge-ochre")
  check("overview card sets ?theme=forge-ochre", page.url().includes("theme=forge-ochre"))
  await page.reload({ waitUntil: "networkidle" })
  check("theme survives a reload", (await page.locator("[data-theme]").first().getAttribute("data-theme")) === "forge-ochre")
  await go("/")
  check("theme survives a visit without ?theme=", (await page.locator("[data-theme]").first().getAttribute("data-theme")) === "forge-ochre")
  check("overview card shows the active theme", await page.getByRole("button", { name: "Active theme" }).isVisible())

  // Command palette: arrows move the highlight, Enter navigates, Escape closes.
  await go("/components/button")
  await page.keyboard.press("Control+k")
  await page.getByRole("dialog").waitFor({ state: "visible" })
  await page.keyboard.type("slider")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("ArrowUp")
  await page.keyboard.press("Enter")
  await page.waitForURL(/\/components\/slider/)
  check("palette arrows and Enter navigate to Slider", page.url().includes("/components/slider"))
  await page.getByRole("dialog").waitFor({ state: "hidden" })
  await page.waitForTimeout(300)
  await page.keyboard.press("Control+k")
  await page.getByRole("dialog").waitFor({ state: "visible" })
  await page.waitForTimeout(300)
  await page.keyboard.press("Escape")
  await page.getByRole("dialog").waitFor({ state: "hidden" })
  check("palette closes on Escape", (await page.getByRole("dialog").count()) === 0)

  // Left rail: name filter and Used by venture filter.
  const rail = page.getByRole("complementary", { name: "Component library" })
  await rail.getByRole("textbox", { name: "Filter components" }).fill("calendar")
  check("name filter keeps Rate calendar", await rail.getByRole("link", { name: "Rate calendar" }).isVisible())
  check("name filter drops Button", (await rail.getByRole("link", { name: "Button", exact: true }).count()) === 0)
  await rail.getByRole("textbox", { name: "Filter components" }).fill("")
  await rail.getByRole("combobox", { name: "Used by" }).click()
  await page.getByRole("option", { name: "park-slip-maps" }).click()
  check("Used by park-slip-maps keeps Price rate grid", await rail.getByRole("link", { name: "Price rate grid" }).isVisible())
  check("Used by park-slip-maps drops Selectable table", (await rail.getByRole("link", { name: "Selectable table" }).count()) === 0)

  // Inspector: refresh the agent snapshot and run a real act() against the live canvas.
  await go("/components/switch")
  const liveSwitch = page.getByRole("region", { name: /Live canvas/ }).getByRole("switch").first()
  const before = await liveSwitch.getAttribute("aria-checked")
  await page.getByRole("button", { name: "Refresh snapshot" }).click()
  check("snapshot exposes setChecked", (await page.getByLabel("Agent snapshot").innerText()).includes("setChecked"))
  await page.getByRole("textbox", { name: "Arguments as JSON" }).fill(before === "true" ? "[false]" : "[true]")
  await page.getByRole("button", { name: "Run act()" }).click()
  await page.getByLabel("Agent result").waitFor()
  check("act() reports ok", (await page.getByLabel("Agent result").innerText()).includes('"ok": true'))
  check("act() flips the live switch", (await liveSwitch.getAttribute("aria-checked")) !== before)

  // React code tab copies exactly what it shows.
  await page.getByRole("tab", { name: "React code" }).click()
  const shown = await page.getByRole("tabpanel", { name: "React code" }).locator("pre code").first().innerText()
  await page.getByRole("button", { name: "Copy" }).first().click()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  check("Copy puts the usage snippet on the clipboard", copied === shown, JSON.stringify([copied.slice(0, 80), shown.slice(0, 80)]))

  // Compare all 4 on several components: four themes, and nothing clipped inside a quadrant.
  for (const slug of ["selectable-table", "rate-calendar", "price-rate-grid", "top-nav", "sms-alert-card", "pagination"]) {
    await go(`/components/${slug}?view=compare`)
    const canvas = page.getByRole("region", { name: /Live canvas/ })
    check(`${slug} compare shows four themes`, (await canvas.locator("[data-theme]").count()) === 4)
    const clipped = await canvas.evaluate((root) =>
      [...root.querySelectorAll("*")]
        .filter((el) => {
          if (el.closest(".pp-visually-hidden") || el.matches(".pp-price-rate-grid-list, .pp-tabs-list, .pp-topnav-links, .pp-topnav-search")) return false
          const overflow = getComputedStyle(el).overflowX
          return overflow !== "visible" && el.clientWidth > 2 && el.scrollWidth > el.clientWidth + 1
        })
        .map((el) => `${el.className}`.slice(0, 60)),
    )
    check(`${slug} compare has nothing clipped`, clipped.length === 0, clipped.join(", "))
  }
  await go("/components/selectable-table?view=compare")
  check("compare table keeps the Status column visible", await page.getByRole("region", { name: /Live canvas/ }).getByRole("columnheader", { name: "Status" }).first().isVisible())

  // Button demo answers every press, in one theme and in each Compare all 4 quadrant.
  await go("/components/button")
  const single = page.getByRole("region", { name: /Live canvas/ })
  await single.getByRole("button", { name: "Start a free week" }).click()
  check("button demo reports the press", (await single.locator("output").innerText()).includes("Pressed once"))
  await go("/components/button?view=compare")
  const quadrants = page.getByRole("region", { name: /Live canvas/ }).locator("[data-theme]")
  for (let i = 0; i < 4; i++) await quadrants.nth(i).getByRole("button", { name: "Start a free week" }).click()
  const readouts = await quadrants.locator("output").allInnerTexts()
  check("every compare quadrant reports its press", readouts.length === 4 && readouts.every((text) => text.includes("Pressed once")), readouts.join(" | "))

  // Held state is visible: the primary button sinks while the pointer is down.
  await go("/components/button")
  const pressable = page.getByRole("region", { name: /Live canvas/ }).getByRole("button", { name: "Start a free week" })
  const pressBox = await pressable.boundingBox()
  await page.mouse.move(pressBox.x + pressBox.width / 2, pressBox.y + pressBox.height / 2)
  await page.mouse.down()
  await page.waitForTimeout(150)
  const held = await pressable.evaluate((el) => getComputedStyle(el).transform)
  await shot("19-button-held")
  await page.mouse.up()
  check("held button moves down a pixel", held !== "none" && held.includes("1)"), held)

  // SelectableTable multiple mode: checkbox column, select all, disabled rows.
  await go("/components/selectable-table")
  await page.getByRole("radio", { name: "multiple", exact: true }).click()
  const multi = page.getByRole("grid", { name: "New openings" })
  check("multiple mode marks the grid multiselectable", (await multi.getAttribute("aria-multiselectable")) === "true")
  const all = page.getByRole("checkbox", { name: "Select every filing" })
  await all.click()
  check("select all picks every enabled filing", (await page.locator(".pp-table-detail").innerText()).startsWith("6 owners"))
  await shot("20-selectable-table-multiple")
  // v0.1.5 app and landing primitives: screenshots in the two product themes plus key interactions.
  for (const [slug, theme, radios] of [
    ["app-shell", "bistro-burgundy", []],
    ["app-shell", "forge-ochre", ["Product:iron-sniper", "dark"]],
    ["auth-card", "bistro-burgundy", []],
    ["auth-card", "forge-ochre", ["code"]],
    ["timeline", "bistro-burgundy", []],
    ["timeline", "forge-ochre", ["alert-log"]],
    ["share-link-bar", "bistro-burgundy", []],
    ["hero-split", "bistro-burgundy", []],
    ["hero-split", "forge-ochre", ["Product:iron-sniper", "dark"]],
    ["hero-split", "bistro-burgundy", ["dark"]],
    ["feature-grid", "forge-ochre", ["icon"]],
    ["page-header", "bistro-burgundy", []],
  ]) {
    await go(`/components/${slug}?theme=${theme}`)
    for (const step of radios) {
      const [label, option] = step.includes(":") ? step.split(":") : [null, step]
      if (label) {
        await page.getByRole("form", { name: "Controls" }).getByRole("combobox", { name: label }).click()
        await page.getByRole("option", { name: option, exact: true }).click()
      } else await page.getByRole("radio", { name: option, exact: true }).click()
    }
    await page.evaluate(() => window.scrollTo(0, 0))
    await shot(`30-${slug}-${theme}${radios.length ? `-${radios.join("-").replace(/:/g, "-")}` : ""}`)
  }
  await go("/components/auth-card?theme=bistro-burgundy")
  const authCanvas = page.getByRole("region", { name: /Live canvas/ })
  await authCanvas.getByRole("textbox", { name: "Email" }).fill("dana@ruizfoods.com")
  await authCanvas.getByRole("button", { name: "Send sign-in code & link" }).click()
  await authCanvas.getByRole("heading", { name: "Check your email" }).waitFor()
  await page.keyboard.type("123")
  await shot("31-auth-card-code-step")
  await page.keyboard.type("456")
  await authCanvas.getByText("That code did not match", { exact: false }).waitFor()
  check("auth card shows a rejected code inline", await authCanvas.getByText("That code did not match", { exact: false }).isVisible())
  await authCanvas.getByRole("textbox", { name: "Verification code" }).fill("000000")
  await authCanvas.getByRole("heading", { name: "Signed in" }).or(authCanvas.getByText("Signed in")).first().waitFor()
  check("auth card verifies the preview code", await authCanvas.getByText("is signed in", { exact: false }).isVisible())

  await go("/components/share-link-bar?theme=forge-ochre")
  const shareCanvas = page.getByRole("region", { name: /Live canvas/ })
  await shareCanvas.getByRole("button", { name: "Copy link" }).click()
  await shareCanvas.getByRole("button", { name: "Copied" }).waitFor({ timeout: 1500 }).catch(() => {})
  check("share link bar shows Copied", await shareCanvas.getByRole("button", { name: "Copied" }).isVisible())
  check("share link bar copies the URL", (await page.evaluate(() => navigator.clipboard.readText())).includes("/r/austin-tx"))
  await shot("32-share-link-bar-copied")

  await go("/components/app-shell?theme=bistro-burgundy")
  const shellCanvas = page.getByRole("region", { name: /Live canvas/ })
  await shellCanvas.getByRole("button", { name: /^Account: / }).click()
  await page.getByRole("menuitem", { name: "Sign out" }).waitFor()
  await shot("33-app-shell-account-menu")
  await page.keyboard.press("Escape")

  // Every component in every theme: visible text meets 4.5:1 (3:1 when large) against its painted ground.
  const contrastFailures = []
  let contrastScanned = 0
  for (const slug of ["components", "patterns"].flatMap((dir) => readdirSync(join(root, "packages/ui/src", dir)))) {
    await go(`/components/${slug}?view=compare`)
    const misses = await page.getByRole("region", { name: /Live canvas/ }).evaluate((root) => {
      const parse = (css) => {
        const m = css.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0]
        return { rgb: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }
      }
      const lum = ([r, g, b]) => {
        const f = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
      }
      const ratio = (x, y) => {
        const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p)
        return (hi + 0.05) / (lo + 0.05)
      }
      const ground = (el) => {
        const layers = []
        for (let node = el; node; node = node.parentElement) {
          const bg = parse(getComputedStyle(node).backgroundColor)
          if (bg.a > 0) layers.push(bg)
          if (bg.a >= 1) break
        }
        let rgb = [255, 255, 255]
        for (const layer of layers.reverse()) rgb = rgb.map((c, i) => c * (1 - layer.a) + layer.rgb[i] * layer.a)
        return rgb
      }
      const out = []
      let scanned = 0
      for (const el of root.querySelectorAll("*")) {
        const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
        if (!text || el.closest("[aria-hidden='true'], .pp-visually-hidden, [data-disabled], [disabled], [aria-disabled='true'], input, textarea")) continue
        const style = getComputedStyle(el)
        if (style.visibility !== "visible" || el.getClientRects().length === 0) continue
        let faded = false
        for (let node = el; node && node !== root; node = node.parentElement) if (Number(getComputedStyle(node).opacity) < 1) faded = true
        if (faded) continue
        const fg = parse(style.color)
        const bg = ground(el)
        const color = fg.rgb.map((c, i) => c * fg.a + bg[i] * (1 - fg.a))
        const size = parseFloat(style.fontSize)
        const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700)
        const r = ratio(color, bg)
        scanned++
        if (r < (large ? 3 : 4.5)) out.push(`${el.closest("[data-theme]")?.getAttribute("data-theme")} "${el.textContent.trim().slice(0, 30)}" ${r.toFixed(2)}`)
      }
      return { out, scanned }
    })
    contrastScanned += misses.scanned
    for (const miss of misses.out) contrastFailures.push(`${slug}: ${miss}`)
  }
  check(`text contrast across every component in all 4 themes: ${contrastScanned} text nodes, ${contrastFailures.length} misses`, contrastScanned > 1000 && contrastFailures.length === 0, contrastFailures.slice(0, 40).join("; "))
  await page.evaluate(() => localStorage.removeItem("pp-design-library-theme"))
} catch (error) {
  problems.push(`script error: ${error.stack ?? error}`)
} finally {
  await browser?.close()
}


// Phone and tablet: no route may scroll sideways, and the key screens are saved for review.
const SLUGS = ["components", "patterns"].flatMap((dir) => readdirSync(join(root, "packages/ui/src", dir)))
const ROUTES = [
  "/",
  "/foundations",
  "/components",
  "/matrix",
  ...THEMES.map(([theme]) => `/compositions/${{ "bistro-burgundy": "opening-radar", "forge-ochre": "iron-sniper", "aegean-coral": "park-slip-maps", "racing-claret": "estate-comp" }[theme]}`),
  ...SLUGS.flatMap((slug) => [`/components/${slug}`, `/components/${slug}?view=compare`]),
]
const VIEWPORTS = [
  ["mobile", 390, 844],
  ["tablet", 768, 1024],
]
let responsiveBrowser
try {
  responsiveBrowser = await chromium.launch()
  for (const [label, width, height] of VIEWPORTS) {
    const context = await responsiveBrowser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: label === "mobile" })
    const page = await context.newPage()
    page.on("console", (msg) => {
      if (msg.type() === "error" || msg.type() === "warning") problems.push(`${label} console ${msg.type()}: ${msg.text()}`)
    })
    page.on("pageerror", (error) => problems.push(`${label} page error: ${error.message}`))
    page.on("requestfailed", (request) => problems.push(`${label} request failed: ${request.url()} ${request.failure()?.errorText}`))
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${label} HTTP ${response.status()}: ${response.url()}`)
    })
    const open = async (path) => {
      await page.goto(`${base}${path}`, { waitUntil: "networkidle" })
      await page.evaluate(() => document.fonts.ready)
    }
    const shot = async (name, fullPage = true) => {
      await page.waitForTimeout(300)
      const path = join(outDir, `${label}-${name}.png`)
      await page.screenshot({ path, fullPage })
      shots.push(path)
    }

    const overflowing = []
    for (const route of ROUTES) {
      await open(route)
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      if (extra > 0) overflowing.push(`${route} (+${extra}px)`)
    }
    check(`${label} ${width}px: no horizontal page overflow on ${ROUTES.length} routes`, overflowing.length === 0, overflowing.join(", "))

    for (const [name, path] of [
      ["01-overview", "/?theme=bistro-burgundy"],
      ["02-foundations", "/foundations?theme=aegean-coral"],
      ["03-workbench-button", "/components/button?theme=forge-ochre"],
      ["04-compare-selectable-table", "/components/selectable-table?view=compare"],
      ["05-rate-calendar", "/components/rate-calendar?theme=aegean-coral"],
      ["06-matrix", "/matrix"],
      ["07-opening-radar", "/compositions/opening-radar"],
      ["08-iron-sniper", "/compositions/iron-sniper"],
      ["09-slipmap", "/compositions/park-slip-maps"],
      ["10-estate-comp", "/compositions/estate-comp"],
    ]) {
      await open(path)
      await shot(name, name !== "06-matrix")
    }

    if (label === "mobile") {
      await open("/components/button")
      check("mobile header scrolls away instead of sticking", (await page.locator("header").first().evaluate((el) => getComputedStyle(el).position)) !== "sticky")
      await page.getByRole("button", { name: "All components" }).click()
      const railDrawer = page.getByRole("dialog", { name: "Components" })
      await railDrawer.waitFor({ state: "visible" })
      await page.waitForTimeout(800)
      const railBox = await railDrawer.boundingBox()
      check("mobile component drawer fits the screen", !!railBox && railBox.x >= -2 && railBox.x + railBox.width <= width + 1, JSON.stringify(railBox))
      await shot("11-component-drawer", false)
      await railDrawer.getByRole("link", { name: "Slider" }).click()
      await page.waitForURL(/\/components\/slider/)
      await railDrawer.waitFor({ state: "hidden" })
      check("mobile drawer navigates and closes", page.url().includes("/components/slider"))

      await page.getByRole("button", { name: /Search components/ }).click()
      await page.getByRole("dialog").waitFor({ state: "visible" })
      await page.keyboard.type("tabs")
      await page.keyboard.press("Enter")
      await page.waitForURL(/\/components\/tabs/)
      check("mobile search icon opens the palette", page.url().includes("/components/tabs"))

      await open("/compositions/opening-radar")
      await page.getByRole("button", { name: "Open full profile" }).click()
      const profile = page.getByRole("dialog")
      await profile.waitFor({ state: "visible" })
      await page.waitForTimeout(500)
      const profileBox = await profile.boundingBox()
      check("mobile profile drawer stays on screen", !!profileBox && profileBox.x >= -1 && profileBox.x + profileBox.width <= width + 1, JSON.stringify(profileBox))
      await shot("12-opening-radar-drawer", false)
      await page.keyboard.press("Escape")

      await open("/components/app-shell?theme=forge-ochre")
      await page.getByRole("region", { name: /Live canvas/ }).getByRole("button", { name: "Open navigation" }).click()
      const navSheet = page.getByRole("dialog", { name: "Opening Radar" })
      await navSheet.waitFor({ state: "visible" })
      await page.waitForTimeout(600)
      const navBox = await navSheet.boundingBox()
      check("mobile app shell nav sheet opens from the left edge", !!navBox && navBox.x >= -1 && navBox.x < 4, JSON.stringify(navBox))
      await shot("14-app-shell-nav-sheet", false)
      await page.keyboard.press("Escape")
      await navSheet.waitFor({ state: "hidden" })
      for (const slug of ["auth-card", "hero-split", "timeline", "share-link-bar", "feature-grid"]) {
        await open(`/components/${slug}?theme=bistro-burgundy`)
        await shot(`15-${slug}`)
      }

      await open("/compositions/estate-comp")
      await page.getByRole("button", { name: "Send the settlement" }).click()
      const confirm = page.getByRole("dialog", { name: /Send the settlement/ })
      await confirm.waitFor({ state: "visible" })
      await page.waitForTimeout(400)
      const confirmBox = await confirm.boundingBox()
      check("mobile settlement dialog fits the screen", !!confirmBox && confirmBox.x >= 0 && confirmBox.x + confirmBox.width <= width, JSON.stringify(confirmBox))
      await shot("13-estate-comp-dialog", false)
    }
    await context.close()
  }
} catch (error) {
  problems.push(`responsive script error: ${error.stack ?? error}`)
} finally {
  await responsiveBrowser?.close()
}
await new Promise((resolve) => server.close(resolve))

console.log(`checks passed: ${checks.filter((c) => c.ok).length}/${checks.length}`)
for (const c of checks) if (c.name.startsWith("text contrast")) console.log(c.name)
console.log(`screenshots: ${shots.length} in ${outDir}`)
if (problems.length) {
  console.log(`problems (${problems.length}):\n${problems.map((p) => `  ${p}`).join("\n")}`)
  process.exit(1)
}
console.log("0 console errors, 0 page errors, 0 failed requests")
