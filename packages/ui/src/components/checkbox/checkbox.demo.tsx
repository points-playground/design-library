import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Checkbox, CheckboxGroupField } from "./checkbox"

export const meta: DemoMeta = {
  slug: "checkbox",
  name: "Checkbox",
  category: "Forms and inputs",
  description: "Chooses options one at a time or as a group, with a label beside each box and the group named by its field.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/checkbox", "@ui-sdk/react/field"],
  keyboard: [
    { keys: "Space", action: "Checks or unchecks the focused box" },
    { keys: "Tab", action: "Moves between boxes" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Only owners with a verified cell" },
    group: { type: "boolean", label: "Show group", default: true },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<Checkbox label="${str(v, "label")}" defaultChecked />\n\n<CheckboxGroupField\n  label="Auction sources"\n  items={["GovDeals", "Municibid", "PublicSurplus"]}\n  defaultValue={["GovDeals"]}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [sources, setSources] = useState<string[]>(["GovDeals", "Municibid"])
  return (
    <div className="pp-demo-stack" style={{ width: 320 }}>
      <Checkbox
        label={str(values, "label", "Only owners with a verified cell")}
        description="Hides filings still searching for an owner."
        defaultChecked
        disabled={bool(values, "disabled")}
      />
      {bool(values, "group", true) && (
        <CheckboxGroupField
          label="Auction sources"
          items={["GovDeals", "Municibid", "PublicSurplus"]}
          value={sources}
          onValueChange={setSources}
          disabled={bool(values, "disabled")}
        />
      )}
    </div>
  )
}

export function MatrixPreview() {
  return <Checkbox label="High-value finds only" defaultChecked />
}
