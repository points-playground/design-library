import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Tabs, type TabItem } from "./tabs"

const ITEMS: TabItem[] = [
  {
    value: "furniture",
    label: "Furniture",
    content: "1968 Danish teak credenza, tagged at $950 after three eBay sold comps from Cincinnati, Dayton and Pittsburgh.",
  },
  {
    value: "glass",
    label: "Glass and Pyrex",
    content: "Pyrex Butterprint, set of four. Five sold comps from $180 to $240, tagged at $165.",
  },
  {
    value: "art",
    label: "Art and frames",
    content: "Ohio River landscape, oil, 1920s. Three sold comps from $600 to $900, tagged at $540.",
  },
  { value: "records", label: "Records", content: "212 LPs, priced as one lot at $1,100.", disabled: true },
]

export const meta: DemoMeta = {
  slug: "tabs",
  name: "Tabs",
  category: "Navigation and search",
  description: "Switches between related panels with one tab selected, an underline or pill indicator that follows the selection.",
  usedBy: ["estate-comp", "opening-radar", "iron-sniper"],
  uiSdk: ["@ui-sdk/react/tabs"],
  behaviors: ["createRovingFocus"],
  keyboard: [
    { keys: "Left and Right arrows", action: "Moves to and selects the previous or next tab" },
    { keys: "Home and End", action: "Selects the first or last tab" },
    { keys: "Tab", action: "Moves from the selected tab into its panel" },
  ],
  controls: {
    variant: { type: "select", label: "Variant", options: ["underline", "pill"], default: "underline" },
    start: { type: "select", label: "Starts on", options: ["furniture", "glass", "art"], default: "furniture" },
  },
  code: (v) =>
    `<Tabs\n  aria-label="Lot categories"\n  variant="${str(v, "variant", "underline")}"\n  defaultValue="${str(v, "start", "furniture")}"\n  items={[{ value: "furniture", label: "Furniture", content: "Danish teak credenza" }]}\n/>`,
}

export function Demo({ values }: DemoProps) {
  return (
    <div style={{ width: 520 }}>
      <Tabs
        key={str(values, "start")}
        aria-label="Lot categories"
        items={ITEMS}
        variant={str(values, "variant", "underline") as "underline" | "pill"}
        defaultValue={str(values, "start", "furniture")}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 300 }}>
      <Tabs aria-label="Lot categories preview" items={ITEMS.slice(0, 2)} defaultValue="furniture" />
    </div>
  )
}
