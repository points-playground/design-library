import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { NumberInput } from "./number-input"

export const meta: DemoMeta = {
  slug: "number-input",
  name: "Number input",
  category: "Forms and inputs",
  description: "Steps, clamps and formats a number, with buttons that repeat while held and a currency or unit format.",
  usedBy: ["iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/number-input"],
  keyboard: [
    { keys: "Up or Down", action: "Steps the value" },
    { keys: "Page Up or Page Down", action: "Takes a large step" },
    { keys: "Enter", action: "Commits, clamps and formats what was typed" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Max all-in price" },
    format: { type: "select", label: "Format", options: ["currency", "hours", "plain"], default: "currency" },
    step: { type: "number", label: "Step", default: 500, min: 1, max: 5000 },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<NumberInput\n  label="${str(v, "label")}"\n  defaultValue={30000}\n  min={0}\n  step={${num(v, "step", 500)}}\n  format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}\n/>`,
}

const FORMATS: Record<string, Intl.NumberFormatOptions | undefined> = {
  currency: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
  hours: { style: "unit", unit: "hour", unitDisplay: "short" },
  plain: undefined,
}

export function Demo({ values }: DemoProps) {
  const format = str(values, "format", "currency")
  return (
    <div style={{ width: 260 }}>
      <NumberInput
        key={format}
        label={str(values, "label", "Max all-in price")}
        defaultValue={format === "hours" ? 3500 : 30000}
        min={0}
        step={num(values, "step", 500)}
        format={FORMATS[format]}
        disabled={bool(values, "disabled")}
        description="Iron Sniper texts you when a machine lands under it."
      />
    </div>
  )
}

export function MatrixPreview() {
  return <NumberInput label="Nights" defaultValue={3} min={1} max={14} />
}
