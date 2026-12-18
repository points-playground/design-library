import { Search } from "lucide-react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { TextField } from "./text-field"

export const meta: DemoMeta = {
  slug: "text-field",
  name: "Text field",
  category: "Forms and inputs",
  description: "A labelled single-line input with an optional icon, a description and an error the Field announces with the control.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/input"],
  keyboard: [
    { keys: "Tab", action: "Moves into the field" },
    { keys: "Type", action: "Edits the value and reports each change" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Owner entity" },
    placeholder: { type: "text", label: "Placeholder", default: "Oak Street Hospitality LLC" },
    description: { type: "text", label: "Description", default: "As filed with the Texas Secretary of State." },
    icon: { type: "boolean", label: "Search icon", default: false },
    error: { type: "boolean", label: "Show error", default: false },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<TextField\n  label="${str(v, "label")}"\n  placeholder="${str(v, "placeholder")}"\n  description="${str(v, "description")}"${bool(v, "error") ? '\n  error="Enter the LLC exactly as filed"' : ""}${bool(v, "disabled") ? "\n  disabled" : ""}\n/>`,
}

export function Demo({ values }: DemoProps) {
  return (
    <div style={{ width: 340 }}>
      <TextField
        label={str(values, "label", "Owner entity")}
        placeholder={str(values, "placeholder")}
        description={str(values, "description") || undefined}
        error={bool(values, "error") ? "Enter the LLC exactly as filed" : undefined}
        disabled={bool(values, "disabled")}
        icon={bool(values, "icon") ? <Search strokeWidth={1.75} /> : undefined}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-stack" style={{ width: 260 }}>
      <TextField label="Search filings" icon={<Search strokeWidth={1.75} />} defaultValue="Casa Brava" />
    </div>
  )
}
