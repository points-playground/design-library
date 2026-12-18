import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { SegmentedControl } from "../../components/segmented-control/segmented-control"
import { FilterBar, type FilterBarTone } from "./filter-bar"

const ironSniperFacets = [
  { value: "track-loaders", label: "Track loaders", count: 14 },
  { value: "under-3500", label: "Under 3,500 hrs", count: 22 },
  { value: "closing-48", label: "Closing in 48 hours", count: 9 },
  { value: "within-150", label: "Within 150 miles", count: 31 },
]

const openingRadarFacets = [
  { value: "austin", label: "Austin" },
  { value: "houston", label: "Houston" },
  { value: "last-7", label: "Filed in the last 7 days" },
]

export const meta: DemoMeta = {
  slug: "filter-bar",
  name: "Filter bar",
  category: "Data and product patterns",
  description:
    "Toggle chips for narrowing a list, with one tab stop, arrow keys between chips, and a Clear all that hands focus back to the first chip when it leaves.",
  usedBy: ["iron-sniper", "opening-radar"],
  uiSdk: ["@ui-sdk/core", "@ui-sdk/react/primitive"],
  behaviors: ["definePrimitive", "createRovingFocus", "createSelection", "createFocusRecovery", "createChange"],
  keyboard: [
    { keys: "Tab", action: "Enters the chips on the last focused chip, then moves to Clear all" },
    { keys: "Left and Right", action: "Moves between chips" },
    { keys: "Home and End", action: "Jumps to the first or last chip" },
    { keys: "Enter or Space", action: "Turns the focused filter on or off" },
  ],
  controls: {
    facets: { type: "select", label: "Data", options: ["Iron Sniper", "Opening Radar"], default: "Iron Sniper" },
    tone: { type: "select", label: "Selected tone", options: ["ink", "accent"], default: "ink" },
    counts: { type: "boolean", label: "Show counts", default: true },
    clear: { type: "boolean", label: "Clear all", default: true },
    label: { type: "boolean", label: "Visible group label", default: false },
    trailing: { type: "boolean", label: "Sort in the same row", default: false },
  },
  code: (v) =>
    `<FilterBar\n  aria-label="Deal filters"\n  tone="${str(v, "tone", "ink")}"\n  facets={facets}\n  value={value}\n  onValueChange={setValue}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const radar = str(values, "facets") === "Opening Radar"
  const [value, setValue] = useState<string[]>(["track-loaders"])
  const [radarValue, setRadarValue] = useState<string[]>(["austin"])
  const counts = bool(values, "counts", true)
  const facets = (radar ? openingRadarFacets : ironSniperFacets).map((facet) =>
    counts ? facet : { value: facet.value, label: facet.label },
  )
  const current = radar ? radarValue : value
  const [sort, setSort] = useState("spread")
  return (
    <div className="pp-demo-stack">
      <FilterBar
        aria-label={radar ? "Filing filters" : "Deal filters"}
        tone={str(values, "tone", "ink") as FilterBarTone}
        facets={facets}
        value={current}
        onValueChange={radar ? setRadarValue : setValue}
        showClear={bool(values, "clear", true)}
        label={bool(values, "label") ? (radar ? "Metro" : "Machines") : undefined}
        trailing={
          bool(values, "trailing") ? (
            <SegmentedControl
              aria-label="Sort"
              size="sm"
              items={[
                { value: "spread", label: "Spread" },
                { value: "closing", label: "Closing" },
              ]}
              value={sort}
              onValueChange={setSort}
            />
          ) : undefined
        }
      />
      <p className="pp-filter-bar-readout">
        {current.length === 0
          ? "Showing all 38 machines"
          : `Filtering by ${facets
              .filter((facet) => current.includes(facet.value))
              .map((facet) => facet.label.toLowerCase())
              .join(" and ")}`}
      </p>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <FilterBar
      aria-label="Preview filters"
      facets={ironSniperFacets.slice(0, 3).map(({ value, label }) => ({ value, label }))}
      defaultValue={["track-loaders"]}
      showClear={false}
    />
  )
}
