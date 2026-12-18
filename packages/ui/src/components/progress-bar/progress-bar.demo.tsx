import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { ProgressBar } from "./progress-bar"

export const meta: DemoMeta = {
  slug: "progress-bar",
  name: "Progress bar",
  category: "Primitives",
  description: "Shows how far a task or a split has come, with an inverse tone for deep accent panels like a settlement.",
  usedBy: ["estate-comp", "park-slip-maps"],
  uiSdk: ["@ui-sdk/react/progress"],
  keyboard: [],
  controls: {
    label: { type: "text", label: "Label", default: "Family share" },
    value: { type: "number", label: "Value", default: 70, min: 0, max: 100, step: 5 },
    indeterminate: { type: "boolean", label: "Indeterminate", default: false },
    showValue: { type: "boolean", label: "Show value", default: true },
    tone: { type: "select", label: "Tone", options: ["accent", "inverse"], default: "accent" },
  },
  code: (v) =>
    `<ProgressBar label="${str(v, "label")}" value={${bool(v, "indeterminate") ? "null" : num(v, "value", 70)}}${bool(v, "showValue") ? " showValue" : ""} tone="${str(v, "tone", "accent")}" />`,
}

export function Demo({ values }: DemoProps) {
  const inverse = str(values, "tone") === "inverse"
  return (
    <div className={inverse ? "pp-progress-demo-deep" : undefined} style={{ width: 320 }}>
      <ProgressBar
        label={str(values, "label", "Family share")}
        value={bool(values, "indeterminate") ? null : num(values, "value", 70)}
        showValue={bool(values, "showValue")}
        tone={inverse ? "inverse" : "accent"}
        format={{ style: "percent" }}
        max={100}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 240 }}>
      <ProgressBar label="Family share" value={70} max={100} showValue format={{ style: "percent" }} />
    </div>
  )
}
