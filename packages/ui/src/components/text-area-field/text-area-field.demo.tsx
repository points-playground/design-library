import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { TextAreaField } from "./text-area-field"

export const meta: DemoMeta = {
  slug: "text-area-field",
  name: "Text area field",
  category: "Forms and inputs",
  description: "Multi-line notes with a label, description and error, growing with its text when autoResize is on.",
  usedBy: ["opening-radar", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/textarea"],
  keyboard: [
    { keys: "Enter", action: "Starts a new line" },
    { keys: "Tab", action: "Leaves the field" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Dana's note" },
    rows: { type: "number", label: "Rows", default: 4, min: 2, max: 10 },
    autoResize: { type: "boolean", label: "Grow with text", default: true },
    error: { type: "boolean", label: "Show error", default: false },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<TextAreaField\n  label="${str(v, "label")}"\n  rows={${num(v, "rows", 4)}}${bool(v, "autoResize") ? "\n  autoResize" : ""}\n  defaultValue="Signed the lease Nov 3."\n/>`,
}

const NOTE =
  "Signed the lease Nov 3. Kitchen quotes are due early January. She prefers texts after 4 PM and asked for a Toast demo with tablet ordering."

export function Demo({ values }: DemoProps) {
  return (
    <div style={{ width: 380 }}>
      <TextAreaField
        label={str(values, "label", "Dana's note")}
        rows={num(values, "rows", 4)}
        autoResize={bool(values, "autoResize")}
        defaultValue={NOTE}
        description="Visible to everyone on the Austin desk."
        error={bool(values, "error") ? "Keep notes under 500 characters" : undefined}
        disabled={bool(values, "disabled")}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <TextAreaField label="Dockmaster note" rows={3} defaultValue="Locked after 9 PM. VHF channel 16 or text." />
    </div>
  )
}
