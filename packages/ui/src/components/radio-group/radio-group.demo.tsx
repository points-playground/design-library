import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { RadioGroup } from "./radio-group"

export const meta: DemoMeta = {
  slug: "radio-group",
  name: "Radio group",
  category: "Forms and inputs",
  description: "Picks one of a few visible options, with selection following the arrow keys and the group named by its field.",
  usedBy: ["opening-radar", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/radio"],
  keyboard: [
    { keys: "Up, Down, Left or Right", action: "Moves to and checks the next option" },
    { keys: "Space", action: "Checks the focused option" },
    { keys: "Tab", action: "Enters on the checked option and leaves the group" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Text me new filings" },
    orientation: { type: "select", label: "Orientation", options: ["vertical", "horizontal"], default: "vertical" },
    descriptions: { type: "boolean", label: "Descriptions", default: true },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<RadioGroup\n  label="${str(v, "label")}"\n  orientation="${str(v, "orientation", "vertical")}"\n  items={[\n    { value: "7am", label: "Every morning at 7 AM" },\n    { value: "instant", label: "As soon as they file" },\n  ]}\n  defaultValue="7am"\n/>`,
}

const CADENCE = [
  { value: "7am", label: "Every morning at 7 AM", description: "One text with yesterday's TABC filings" },
  { value: "instant", label: "As soon as they file", description: "Up to 14 texts a day in Austin" },
  { value: "weekly", label: "Monday digest", description: "A single summary for the week" },
]

export function Demo({ values }: DemoProps) {
  const [cadence, setCadence] = useState<string | null>("7am")
  const withDescriptions = bool(values, "descriptions", true)
  return (
    <div style={{ width: 360 }}>
      <RadioGroup
        label={str(values, "label", "Text me new filings")}
        orientation={str(values, "orientation", "vertical") as "vertical" | "horizontal"}
        disabled={bool(values, "disabled")}
        items={withDescriptions ? CADENCE : CADENCE.map(({ description: _d, ...item }) => item)}
        value={cadence}
        onValueChange={setCadence}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <RadioGroup
      label="Rate view"
      orientation="horizontal"
      items={[
        { value: "month", label: "Month" },
        { value: "season", label: "Season" },
      ]}
      defaultValue="month"
    />
  )
}
