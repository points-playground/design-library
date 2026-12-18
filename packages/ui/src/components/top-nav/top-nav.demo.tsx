import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Avatar } from "../avatar/avatar"
import { Button } from "../button/button"
import { TopNav, type TopNavLayout, type TopNavProps } from "./top-nav"

type Preset = Omit<TopNavProps, "layout">

const PRESETS: Record<TopNavLayout, Preset> = {
  underline: {
    brand: "Opening Radar",
    links: [
      { value: "feed", label: "Feed" },
      { value: "owners", label: "Owners" },
      { value: "metros", label: "Metros" },
      { value: "pricing", label: "Pricing" },
    ],
    meta: <span>Austin and Houston</span>,
    actions: (
      <Button variant="ghost" size="sm">
        Sign in
      </Button>
    ),
  },
  "dark-pill": {
    brand: "Iron Sniper",
    links: [
      { value: "deals", label: "Deals" },
      { value: "watchlists", label: "Watchlists" },
      { value: "dealers", label: "Dealers" },
      { value: "pricing", label: "Pricing" },
    ],
    actions: (
      <Button variant="outline-inverse" size="sm">
        Sign in
      </Button>
    ),
  },
  "search-pill": {
    brand: "Slipmap",
    links: [],
    search: {
      label: "Search slips",
      segments: [
        { label: "Marina", value: "Pilot House, Key Largo" },
        { label: "Dates", value: "Feb 16 to 19" },
        { label: "Boat", value: "42 ft Grady-White" },
      ],
    },
    actions: (
      <>
        <Button variant="ghost" size="sm">
          List your marina
        </Button>
        <Avatar name="Rhea Kowalski" tone="ink" />
      </>
    ),
  },
  masthead: {
    brand: "Estate Comp",
    links: [
      { value: "furniture", label: "Furniture" },
      { value: "glass", label: "Glass and Pyrex" },
      { value: "ceramics", label: "Ceramics" },
      { value: "art", label: "Art and frames" },
      { value: "jewelry", label: "Jewelry" },
      { value: "records", label: "Records" },
      { value: "sold", label: "Sold this week" },
    ],
    defaultValue: "sold",
    meta: <span>Sale 214 at 88 Oak St, Columbus, Ohio</span>,
    actions: (
      <>
        <Button variant="ghost" size="sm">
          Search lots
        </Button>
        <Button variant="secondary" size="sm">
          My sale list
        </Button>
      </>
    ),
  },
}

export const meta: DemoMeta = {
  slug: "top-nav",
  name: "Top nav",
  category: "Navigation and search",
  description: "The product header in all four Pa6 layouts: an underlined bar under a 6px strip, a charcoal pill nav, a floating search pill, and a serif masthead closed by a double rule.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button", "@ui-sdk/react/separator", "@ui-sdk/react/avatar"],
  keyboard: [
    { keys: "Tab", action: "Moves through the brand links, search segments and actions" },
    { keys: "Enter or Space", action: "Opens the focused section, marked with aria-current" },
  ],
  controls: {
    layout: {
      type: "select",
      label: "Layout",
      options: ["underline", "dark-pill", "search-pill", "masthead"],
      default: "underline",
    },
  },
  code: (v) => {
    const layout = str(v, "layout", "underline") as TopNavLayout
    const preset = PRESETS[layout]
    return `<TopNav\n  layout="${layout}"\n  brand="${preset.brand}"\n  links={${JSON.stringify(preset.links.slice(0, 2))}}\n/>`
  },
}

export function Demo({ values }: DemoProps) {
  const layout = str(values, "layout", "underline") as TopNavLayout
  return (
    <div style={{ width: "100%", minWidth: 760 }}>
      <TopNav key={layout} layout={layout} {...PRESETS[layout]} />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: "100%" }}>
      <TopNav layout="underline" brand="Opening Radar" links={PRESETS.underline.links.slice(0, 2)} aria-label="Preview sections" />
    </div>
  )
}
