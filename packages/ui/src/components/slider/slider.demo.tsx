import { useState } from "react"
import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { Slider } from "./slider"

export const meta: DemoMeta = {
  slug: "slider",
  name: "Slider",
  category: "Forms and inputs",
  description: "Drags a number or a range along a track, with each thumb named and the formatted value shown beside the label.",
  usedBy: ["iron-sniper", "park-slip-maps"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/slider"],
  keyboard: [
    { keys: "Left or Right", action: "Moves the thumb one step" },
    { keys: "Page Up or Page Down", action: "Moves a large step" },
    { keys: "Home or End", action: "Jumps to the minimum or maximum" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Search radius" },
    range: { type: "boolean", label: "Range", default: false },
    step: { type: "number", label: "Step", default: 10, min: 1, max: 50 },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    bool(v, "range")
      ? `<Slider\n  label="Nightly range"\n  defaultValue={[148, 268]}\n  min={100}\n  max={320}\n  thumbLabels={["Lowest rate", "Highest rate"]}\n  format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}\n/>`
      : `<Slider\n  label="${str(v, "label")}"\n  defaultValue={250}\n  min={25}\n  max={500}\n  step={${num(v, "step", 10)}}\n  format={{ style: "unit", unit: "mile" }}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [radius, setRadius] = useState<number | number[]>(250)
  const step = num(values, "step", 10)
  if (bool(values, "range")) {
    return (
      <div style={{ width: 340 }}>
        <Slider
          label="Nightly range"
          defaultValue={[148, 268]}
          min={100}
          max={320}
          step={step}
          thumbLabels={["Lowest rate", "Highest rate"]}
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          disabled={bool(values, "disabled")}
          description="Carla's smart pricing stays inside this band."
        />
      </div>
    )
  }
  return (
    <div style={{ width: 340 }}>
      <Slider
        label={str(values, "label", "Search radius")}
        value={radius}
        onValueChange={setRadius}
        min={25}
        max={500}
        step={step}
        format={{ style: "unit", unit: "mile" }}
        disabled={bool(values, "disabled")}
        description="A day's haul of Columbus is about 250 miles."
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 240 }}>
      <Slider label="Max hours" defaultValue={3500} min={0} max={8000} step={250} />
    </div>
  )
}
