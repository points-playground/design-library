export type ThemeId =
  | "bistro-burgundy"
  | "forge-ochre"
  | "aegean-coral"
  | "racing-claret"

export type Venture =
  | "opening-radar"
  | "iron-sniper"
  | "park-slip-maps"
  | "estate-comp"

export type SwatchRole =
  | "ground"
  | "accent"
  | "accent-deep"
  | "tint"
  | "muted"
  | "secondary"
  | "highlight"
  | "positive"
  | "positive-wash"
  | "cta"
  | "ink"
  | "ink-muted"
  | "hairline"
  | "contrast-band"

export interface Swatch {
  name: string
  hex: string
  role: SwatchRole
  textOn?: string
  usage: string
}

export interface ThemeFonts {
  display: string
  body: string
  mono: string
  displayWeight: number
  note: string
}

export interface Theme {
  id: ThemeId
  name: string
  venture: Venture
  product: string
  summary: string
  accent: string
  fonts: ThemeFonts
  swatches: Swatch[]
  motif: string[]
}

export const THEMES: readonly Theme[] = [
  {
    id: "bistro-burgundy",
    name: "Bistro Burgundy",
    venture: "opening-radar",
    product: "Opening Radar",
    summary: "Burgundy acts, amber marks what is new, sage confirms a real person.",
    accent: "#7E1D39",
    fonts: {
      display: "DM Sans",
      body: "DM Sans",
      mono: "IBM Plex Mono",
      displayWeight: 600,
      note: "DM Sans 600 for display, 400 for reading",
    },
    swatches: [
      { name: "Crisp white", hex: "#FFFFFF", role: "ground", textOn: "#16181B", usage: "Every page surface" },
      { name: "Bistro burgundy", hex: "#7E1D39", role: "accent", textOn: "#FFFFFF", usage: "Primary action, top strip, contrast band" },
      { name: "Rose ice", hex: "#FDF2F5", role: "tint", textOn: "#7E1D39", usage: "Selected row" },
      { name: "Amber gold", hex: "#B47B1E", role: "highlight", usage: "1px border on new filings and permits" },
      { name: "Cool ice", hex: "#F5F7FA", role: "muted", textOn: "#4E5560", usage: "Table header, notes" },
      { name: "Botanical sage", hex: "#1D6F57", role: "positive", textOn: "#FFFFFF", usage: "Owner matched, verified" },
      { name: "Sage wash", hex: "#E6F4EF", role: "positive-wash", textOn: "#1D6F57", usage: "Positive pill ground" },
      { name: "Ink", hex: "#16181B", role: "ink", textOn: "#FFFFFF", usage: "Headings and body" },
    ],
    motif: [
      "6px burgundy strip above a white nav with an underlined active link",
      "Solid burgundy band behind section headings, white cards overlapping its lower edge",
      "Selected row on rose ice with a 3px burgundy left edge",
    ],
  },
  {
    id: "forge-ochre",
    name: "Forge Ochre",
    venture: "iron-sniper",
    product: "Iron Sniper",
    summary: "Gold is reserved for the deal you should act on. Emerald only ever means money made.",
    accent: "#E5A00D",
    fonts: {
      display: "Archivo",
      body: "Archivo",
      mono: "JetBrains Mono",
      displayWeight: 700,
      note: "Archivo 700 display, 400 for reading",
    },
    swatches: [
      { name: "Forge charcoal", hex: "#161719", role: "contrast-band", textOn: "#FFFFFF", usage: "Top nav, hero and contrast band" },
      { name: "Steel ice", hex: "#F4F5F7", role: "muted", textOn: "#4E5560", usage: "Ranked list header" },
      { name: "Sheet", hex: "#FFFFFF", role: "ground", textOn: "#16181B", usage: "Deal desk workspace" },
      { name: "Ochre gold", hex: "#E5A00D", role: "accent", textOn: "#141518", usage: "Primary action, active pin and edge" },
      { name: "Deep ochre", hex: "#D48B06", role: "accent-deep", textOn: "#141518", usage: "Hover" },
      { name: "Forest emerald", hex: "#157A3E", role: "positive", textOn: "#FFFFFF", usage: "Profit spread only" },
      { name: "Emerald wash", hex: "#E8F5EC", role: "positive-wash", textOn: "#157A3E", usage: "Spread pill ground" },
      { name: "Steel blue", hex: "#255480", role: "secondary", textOn: "#FFFFFF", usage: "Auction source tags" },
    ],
    motif: [
      "Matte charcoal nav and hero handing off to a pure white workspace",
      "Ochre active edge and pins, tabular monospace numbers",
      "Emerald spread pills that only ever mean money made",
    ],
  },
  {
    id: "aegean-coral",
    name: "Aegean Coral",
    venture: "park-slip-maps",
    product: "Slipmap",
    summary: "Teal is the water and everything you can select. Coral only ever marks the slip you are about to lock. Teak amber prices the busy weeks.",
    accent: "#0E6B74",
    fonts: {
      display: "Manrope",
      body: "Manrope",
      mono: "JetBrains Mono",
      displayWeight: 700,
      note: "Manrope 700 and 500",
    },
    swatches: [
      { name: "Crisp white", hex: "#FFFFFF", role: "ground", textOn: "#16181B", usage: "Every page surface" },
      { name: "Aegean teal", hex: "#0E6B74", role: "accent", textOn: "#FFFFFF", usage: "Selection, search orb, your stay" },
      { name: "Seafoam ice", hex: "#EEF8F9", role: "tint", textOn: "#0E6B74", usage: "Callouts and search segment" },
      { name: "Buoy coral", hex: "#C4412F", role: "cta", textOn: "#FFFFFF", usage: "The single booking action" },
      { name: "Teak amber", hex: "#C88726", role: "highlight", usage: "2px outline on peak dates" },
      { name: "Harbor mist", hex: "#F1F4F6", role: "muted", textOn: "#4E5560", usage: "Booked and repair nights" },
      { name: "Maritime ink", hex: "#0C2330", role: "ink", textOn: "#FFFFFF", usage: "Avatars and deep text" },
    ],
    motif: [
      "Floating search pill with a teal orb button",
      "Seafoam callout panels, coral reserved for one focal action",
      "Amber-outlined peak dates on a white rate calendar",
    ],
  },
  {
    id: "racing-claret",
    name: "Racing Claret",
    venture: "estate-comp",
    product: "Estate Comp",
    summary: "Racing green settles the money, claret flags the find, the ledger stays out of the way.",
    accent: "#14532D",
    fonts: {
      display: "Newsreader",
      body: "Source Sans 3",
      mono: "IBM Plex Mono",
      displayWeight: 400,
      note: "Newsreader 400 for display, Source Sans 3 for reading",
    },
    swatches: [
      { name: "Gallery white", hex: "#FFFFFF", role: "ground", textOn: "#16181B", usage: "Every page surface" },
      { name: "British racing green", hex: "#14532D", role: "accent", textOn: "#FFFFFF", usage: "Primary action, active nav" },
      { name: "Racing deep", hex: "#0F4023", role: "accent-deep", textOn: "#FFFFFF", usage: "Settlement panel" },
      { name: "Heritage claret", hex: "#7A2246", role: "secondary", textOn: "#FFFFFF", usage: "High-value find pill" },
      { name: "Green wash", hex: "#EAF4EE", role: "positive-wash", textOn: "#14532D", usage: "Versus estimate pill" },
      { name: "Cool stone", hex: "#F4F5F6", role: "muted", textOn: "#3E4347", usage: "Sold pills" },
      { name: "Hairline", hex: "#E3E6EA", role: "hairline", usage: "Ledger rules" },
    ],
    motif: [
      "Centered serif masthead closed by a double rule",
      "Deep racing green settlement panel with white type",
      "Solid claret pills for high-value finds, borderless ledger",
    ],
  },
]

export const THEME_IDS = THEMES.map((theme) => theme.id)

export const VENTURES: readonly { id: Venture; name: string; theme: ThemeId }[] = THEMES.map(
  (theme) => ({ id: theme.venture, name: theme.product, theme: theme.id }),
)

export function themeById(id: string): Theme | undefined {
  return THEMES.find((theme) => theme.id === id)
}

function channel(hex: string, index: number) {
  return parseInt(hex.replace("#", "").slice(index * 2, index * 2 + 2), 16) / 255
}

function linear(value: number) {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(hex: string) {
  const [r, g, b] = [0, 1, 2].map((i) => linear(channel(hex, i)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export function toOklch(hex: string) {
  const [r, g, b] = [0, 1, 2].map((i) => linear(channel(hex, i)))
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.sqrt(A * A + B * B)
  const H = C < 0.0005 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360
  return { l: L, c: C, h: H }
}

export function formatOklch(hex: string) {
  const { l, c, h } = toOklch(hex)
  return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${Math.round(h)})`
}
