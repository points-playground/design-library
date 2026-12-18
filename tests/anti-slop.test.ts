import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { describe, expect, test } from "vitest"

const ROOT = join(__dirname, "..")
const SCAN_DIRS = ["packages/tokens/src", "packages/ui/src", "apps/studio/src"]
const EXTRA_FILES = ["apps/studio/index.html", "docker/nginx.conf"]
const EXTENSIONS = /\.(ts|tsx|css|html|conf)$/

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === "node_modules" || name === "dist" ? [] : walk(path)
    return EXTENSIONS.test(name) ? [path] : []
  })
}

const FILES = [...SCAN_DIRS.flatMap((dir) => walk(join(ROOT, dir))), ...EXTRA_FILES.map((file) => join(ROOT, file))].map(
  (path) => ({ path: relative(ROOT, path), text: readFileSync(path, "utf8") }),
)
const SOURCE = FILES.filter((file) => /\.(tsx?|css|html)$/.test(file.path))
const TSX = FILES.filter((file) => file.path.endsWith(".tsx"))
const CSS = FILES.filter((file) => file.path.endsWith(".css"))

type Hit = string

function scan(files: typeof FILES, pattern: RegExp, skip?: (match: RegExpExecArray, line: string) => boolean): Hit[] {
  const hits: Hit[] = []
  for (const file of files) {
    file.text.split("\n").forEach((line, index) => {
      const regex = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`)
      let match: RegExpExecArray | null
      while ((match = regex.exec(line))) {
        if (!skip?.(match, line)) hits.push(`${file.path}:${index + 1}: ${line.trim().slice(0, 140)}`)
      }
    })
  }
  return hits
}

function hexToHsl(hex: string) {
  const value = hex.length === 4 ? hex.replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3") : hex
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  if (d === 0) return { h: 0, s: 0, l }
  const s = d / (1 - Math.abs(2 * l - 1))
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  h = (h * 60 + 360) % 360
  return { h, s, l }
}

const BANNED_WARM_HEX = ["#FAF7F2", "#F2F1EC", "#F9F7F2", "#FAF8F4", "#FBF2E1", "#FAF0D7", "#F8F1E3", "#F5F0E6", "#FDF6E3", "#FFF8E7"]

describe("anti-slop gate", () => {
  test("scans a real set of files", () => {
    expect(TSX.length).toBeGreaterThan(80)
    expect(CSS.length).toBeGreaterThan(30)
  })

  test("no warm beige, ivory, cream, sand or alabaster surfaces", () => {
    const banned = scan(SOURCE, new RegExp(BANNED_WARM_HEX.map((hex) => hex.slice(1)).join("|"), "i"))
    const warmLight = scan(SOURCE, /#[0-9a-fA-F]{6}\b/, (match) => {
      const { h, s, l } = hexToHsl(match[0])
      return !(l > 0.86 && s > 0.12 && h >= 18 && h <= 75)
    })
    const keywords = scan(
      CSS,
      /\b(beige|ivory|cornsilk|linen|oldlace|floralwhite|antiquewhite|papayawhip|blanchedalmond|bisque|wheat|seashell|lemonchiffon)\b/i,
    )
    expect([...banned, ...warmLight, ...keywords]).toEqual([])
  })

  test("every theme grounds on pure #FFFFFF", () => {
    const themes = readFileSync(join(ROOT, "packages/tokens/src/themes.css"), "utf8")
    const grounds = [...themes.matchAll(/--pp-(bg|surface):\s*(#[0-9a-fA-F]+)/g)].map((m) => m[2].toLowerCase())
    expect(grounds.length).toBeGreaterThanOrEqual(2)
    expect(new Set(grounds)).toEqual(new Set(["#ffffff"]))
  })

  test("no all-caps or tracked eyebrows", () => {
    const transforms = scan(CSS, /text-transform:\s*uppercase|font-variant:\s*(all-)?small-caps/i)
    const utilities = scan(TSX, /className=[^>]*\b(uppercase|tracking-wide|tracking-wider|tracking-widest|small-caps)\b/)
    const tracked = scan(CSS, /letter-spacing:\s*0?\.(0[5-9]|[1-9])\d*em/)
    const shouting = scan(TSX, />\s*[A-Z][A-Z]{2,}(?: [A-Z]{3,})+\s*</)
    expect([...transforms, ...utilities, ...tracked, ...shouting]).toEqual([])
  })

  test("no gradients or glowing shadows", () => {
    const gradients = scan(SOURCE, /(linear|radial|conic)-gradient|\bbg-(gradient|linear|radial|conic)-|\b(from|via)-\[?#/)
    const glows = scan(SOURCE, /drop-shadow|text-shadow|shadow-\[0_0_|0 0 \d{2,}px\s+(rgb|#)/)
    expect([...gradients, ...glows]).toEqual([])
  })

  test("no hero KPI stat rows", () => {
    const stats = scan(
      TSX,
      /\b\d{1,3}(,\d{3})*\+\s*(users|customers|teams|companies|downloads)|99\.9+%\s*uptime|\b\d+x\s+faster\b/i,
    )
    expect(stats).toEqual([])
  })

  test("no Inter, Bricolage or Fraunces in theme typography", () => {
    expect(scan(SOURCE, /\b(Inter|Bricolage|Fraunces)\b/)).toEqual([])
  })

  test("no em-dashes, middots, X-not-Y cliches or audit footers", () => {
    const dashes = scan(SOURCE, /—/)
    const middots = scan(SOURCE, /·|•\s*\S+\s*•|&middot;/)
    const cliches = scan(TSX, /[>"'`][^<"'`]*\b\w+, not (just )?(a|an|the)?\s*\w+[^<"'`]*[<"'`]/i)
    const footers = scan(SOURCE, /anti-slop (audit|check)|slop[- ]free/i)
    expect([...dashes, ...middots, ...cliches, ...footers]).toEqual([])
  })

  test("icons are lucide-react at a 1.5 to 1.75 stroke, no hand-drawn svg", () => {
    const inlineSvg = scan(TSX, /<svg\b|<path\b|<circle\b|<polygon\b/)
    const strokes = scan(TSX, /strokeWidth=\{?\s*["']?([\d.]+)/, (match) => {
      const width = Number(match[1])
      return width >= 1.5 && width <= 1.75
    })
    const cssStrokes = scan(CSS, /stroke-width:\s*([\d.]+)/, (match) => {
      const width = Number(match[1])
      return width >= 1.5 && width <= 1.75
    })
    const iconLibraries = scan(TSX, /from\s+["'](react-icons|@heroicons|@phosphor-icons|@tabler\/icons|react-feather)/)
    expect([...inlineSvg, ...strokes, ...cssStrokes, ...iconLibraries]).toEqual([])
  })

  test("no hand-rolled ARIA widget roles next to ui-sdk", () => {
    const roles = scan(
      TSX,
      /role=["'{](dialog|alertdialog|listbox|option|menu|menuitem|menubar|tablist|tab|tabpanel|switch|slider|radiogroup|radio|checkbox|toolbar|tree|treeitem|separator|combobox|grid|gridcell|row|status)["'}]/,
    )
    expect(roles).toEqual([])
  })

  test("ui-sdk is imported only from component entries, never a root or internal path", () => {
    const root = scan(SOURCE, /from\s+["']@ui-sdk\/react["']/)
    const internal = scan(SOURCE, /@ui-sdk\/core\/internal/)
    const asProp = scan(TSX, /<[A-Z]\w*[^>]*\sas=\{/)
    expect([...root, ...internal, ...asProp]).toEqual([])
  })

  test("comments stay rare: no JSDoc blocks on app code", () => {
    expect(scan(SOURCE.filter((file) => /\.tsx?$/.test(file.path)), /^\s*\/\*\*/)).toEqual([])
  })
})
