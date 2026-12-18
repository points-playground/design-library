import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { SegmentedControl } from "./segmented-control"

const VIEWS = ["Month", "Season"]
const NAV = ["Deals", "Watchlists", "Dealers", "Pricing"]

export const meta: DemoMeta = {
  slug: "segmented-control",
  name: "Segmented control",
  category: "Navigation and search",
  description: "Picks one of a few options from a row, with an indicator that slides to the choice. The dark tone is the Iron Sniper nav pill.",
  usedBy: ["iron-sniper", "park-slip-maps", "opening-radar", "estate-comp"],
  uiSdk: ["@ui-sdk/react/segmented-control"],
  behaviors: ["createRovingFocus"],
  keyboard: [
    { keys: "Left and Right arrows", action: "Moves to and checks the previous or next option" },
    { keys: "Space", action: "Checks the focused option" },
    { keys: "Tab", action: "Enters on the checked option and leaves the group" },
  ],
  controls: {
    set: { type: "select", label: "Options", options: ["Calendar view", "Product nav"], default: "Calendar view" },
    tone: { type: "select", label: "Tone", options: ["light", "dark"], default: "light" },
    size: { type: "select", label: "Size", options: ["sm", "md"], default: "md" },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<SegmentedControl\n  aria-label="${str(v, "set") === "Product nav" ? "Sections" : "Calendar view"}"\n  items={${JSON.stringify(str(v, "set") === "Product nav" ? NAV : VIEWS)}}\n  tone="${str(v, "tone", "light")}"\n  size="${str(v, "size", "md")}"\n/>`,
}

export function Demo({ values }: DemoProps) {
  const nav = str(values, "set") === "Product nav"
  const dark = str(values, "tone") === "dark"
  return (
    <div className={dark ? "pp-segmented-demo-dark" : undefined}>
      <SegmentedControl
        key={nav ? "nav" : "view"}
        aria-label={nav ? "Sections" : "Calendar view"}
        items={nav ? NAV : VIEWS}
        defaultValue={nav ? "Deals" : "Month"}
        tone={dark ? "dark" : "light"}
        size={str(values, "size", "md") as "sm" | "md"}
        disabled={bool(values, "disabled")}
      />
    </div>
  )
}

export function MatrixPreview() {
  return <SegmentedControl aria-label="Calendar view preview" items={VIEWS} defaultValue="Month" />
}
