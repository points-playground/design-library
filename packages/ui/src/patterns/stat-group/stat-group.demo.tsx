import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { StatGroup, type StatItem, type StatSize } from "./stat-group"

export const meta: DemoMeta = {
  slug: "stat-group",
  name: "Stat group",
  category: "Data and product patterns",
  description: "A row of measured numbers under thin rules, one description list for the set. Wraps to two columns when its container runs narrow.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    set: { type: "select", label: "Product", options: ["iron-sniper", "estate-comp", "opening-radar"], default: "iron-sniper" },
    size: { type: "select", label: "Size", options: ["sm", "md", "lg"], default: "md" },
    onDark: { type: "boolean", label: "On dark band", default: false },
  },
  code: (v) =>
    `<StatGroup\n  aria-label="This week near Columbus"\n  size="${str(v, "size", "md")}"${bool(v, "onDark") ? "\n  onDark" : ""}\n  items={[\n    { id: "lots", label: "Lots watched", value: "1,284" },\n    { id: "under", label: "Under dealer retail", value: "37", tone: "positive" },\n    { id: "spread", label: "Best spread", value: "$14,850", hint: "Cat 262D, GovDeals" },\n  ]}\n/>`,
}

const sets: Record<string, { label: string; items: StatItem[] }> = {
  "iron-sniper": {
    label: "This week near Columbus",
    items: [
      { id: "lots", label: "Lots watched", value: "1,284", hint: "Within 120 miles" },
      { id: "under", label: "Under dealer retail", value: "37", tone: "positive" },
      { id: "spread", label: "Best spread", value: "$14,850", hint: "Cat 262D, GovDeals", tone: "positive" },
      { id: "close", label: "Closing today", value: "9", tone: "accent" },
    ],
  },
  "estate-comp": {
    label: "Hale family settlement",
    items: [
      { id: "lots", label: "Lots sold", value: "212", hint: "Of 240 tagged" },
      { id: "gross", label: "Square sales", value: "$18,420" },
      { id: "family", label: "Paid to family", value: "$12,894", tone: "positive" },
    ],
  },
  "opening-radar": {
    label: "Austin filings, December",
    items: [
      { id: "filings", label: "New filings", value: "146", hint: "TABC and city permits" },
      { id: "owners", label: "Owners matched", value: "118", tone: "positive" },
      { id: "fresh", label: "Filed today", value: "7", tone: "accent" },
    ],
  },
}

export function Demo({ values }: DemoProps) {
  const set = sets[str(values, "set", "iron-sniper")] ?? sets["iron-sniper"]
  const onDark = bool(values, "onDark")
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 720,
        padding: onDark ? 24 : 0,
        borderRadius: onDark ? "var(--pp-radius-lg)" : undefined,
        backgroundColor: onDark ? "var(--pp-band-bg)" : undefined,
      }}
    >
      <StatGroup aria-label={set.label} items={set.items} size={str(values, "size", "md") as StatSize} onDark={onDark} />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: "100%", maxWidth: 240 }}>
      <StatGroup aria-label="Hale family settlement" size="sm" items={sets["estate-comp"].items.slice(1)} />
    </div>
  )
}
