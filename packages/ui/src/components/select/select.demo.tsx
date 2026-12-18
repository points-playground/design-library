import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Select } from "./select"

export const meta: DemoMeta = {
  slug: "select",
  name: "Select",
  category: "Forms and inputs",
  description: "Picks one value from a popup list, with typeahead, a check on the chosen item and form submission by name.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/select"],
  keyboard: [
    { keys: "Enter, Space or Down", action: "Opens the list" },
    { keys: "Up or Down", action: "Moves the highlight" },
    { keys: "Type a letter", action: "Jumps to a matching item" },
    { keys: "Escape", action: "Closes without choosing" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Metro" },
    size: { type: "select", label: "Size", options: ["md", "sm"], default: "md" },
    hideLabel: { type: "boolean", label: "Hide label", default: false },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<Select\n  label="${str(v, "label")}"\n  size="${str(v, "size", "md")}"\n  items={["Austin", "Houston", "Dallas", "San Antonio"]}\n  defaultValue="Austin"\n/>`,
}

const METROS = ["Austin", "Houston", "Dallas", "San Antonio"]

export function Demo({ values }: DemoProps) {
  const [metro, setMetro] = useState<string | null>("Austin")
  return (
    <div className="pp-demo-stack" style={{ width: 280 }}>
      <Select
        label={str(values, "label", "Metro")}
        size={str(values, "size", "md") as "sm" | "md"}
        hideLabel={bool(values, "hideLabel")}
        disabled={bool(values, "disabled")}
        items={METROS}
        value={metro}
        onValueChange={setMetro}
      />
      <p style={{ margin: 0, fontSize: 13, color: "var(--pp-ink-3)" }}>
        Showing filings for {metro ?? "no metro"}
      </p>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 220 }}>
      <Select
        label="Auction source"
        items={["GovDeals", "Municibid", "PublicSurplus"]}
        defaultValue="GovDeals"
      />
    </div>
  )
}
