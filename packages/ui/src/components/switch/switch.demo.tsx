import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Switch } from "./switch"

export const meta: DemoMeta = {
  slug: "switch",
  name: "Switch",
  category: "Forms and inputs",
  description: "Turns a setting on or off at once, like smart pricing or a price alert, with its label and description beside it.",
  usedBy: ["iron-sniper", "park-slip-maps"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/switch"],
  keyboard: [
    { keys: "Space or Enter", action: "Turns it on or off" },
    { keys: "Tab", action: "Moves to the next control" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Smart pricing" },
    description: { type: "text", label: "Description", default: "Follows regattas and weather" },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<Switch\n  label="${str(v, "label")}"\n  description="${str(v, "description")}"\n  defaultChecked${bool(v, "disabled") ? "\n  disabled" : ""}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [on, setOn] = useState(true)
  return (
    <div className="pp-demo-stack" style={{ width: 320 }}>
      <Switch
        label={str(values, "label", "Smart pricing")}
        description={str(values, "description") || undefined}
        disabled={bool(values, "disabled")}
        checked={on}
        onCheckedChange={setOn}
      />
      <p style={{ margin: 0, fontSize: 13, color: "var(--pp-ink-3)" }}>
        {on ? "Nightly range $148 to $268" : "Flat $186 every night"}
      </p>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <Switch label="Text me under $30,000" description="Cat 259D within 250 miles" defaultChecked />
    </div>
  )
}
