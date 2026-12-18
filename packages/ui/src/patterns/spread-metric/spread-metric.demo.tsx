import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { SpreadMetric, type SpreadMetricVariant } from "./spread-metric"

export const meta: DemoMeta = {
  slug: "spread-metric",
  name: "Spread metric",
  category: "Data and product patterns",
  description: "Shows money made against a reference price in tabular mono. Emerald only ever means profit; a loss drops to neutral ink.",
  usedBy: ["iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    variant: { type: "select", label: "Variant", options: ["pill", "inline", "large"], default: "pill" },
    value: { type: "number", label: "Value", default: 14850, min: -20000, max: 60000, step: 50 },
    delta: { type: "number", label: "Large delta", default: 700, min: -2000, max: 5000, step: 10 },
    suffix: { type: "text", label: "Suffix", default: "" },
    signed: { type: "boolean", label: "Show plus sign", default: true },
  },
  code: (v) => {
    const variant = str(v, "variant", "pill")
    const suffix = str(v, "suffix")
    return variant === "large"
      ? `<SpreadMetric variant="large" value={950} delta={${num(v, "delta", 700)}} suffix="${suffix || "vs estimate"}" />`
      : `<SpreadMetric variant="${variant}" value={${num(v, "value", 14850)}}${suffix ? ` suffix="${suffix}"` : ""} label="Spread over dealer retail" />`
  },
}

export function Demo({ values }: DemoProps) {
  const variant = str(values, "variant", "pill") as SpreadMetricVariant
  const suffix = str(values, "suffix") || undefined
  if (variant === "large") {
    return <SpreadMetric variant="large" value={950} delta={num(values, "delta", 700)} suffix={suffix ?? "vs estimate"} label="Tag price" />
  }
  return (
    <SpreadMetric
      variant={variant}
      value={num(values, "value", 14850)}
      suffix={suffix}
      signed={bool(values, "signed", true)}
      label="Spread over dealer retail"
    />
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-row">
      <SpreadMetric value={14850} label="Spread" />
      <SpreadMetric value={6120} suffix="vs estimate" label="Payout" />
      <SpreadMetric value={-1200} variant="inline" label="Spread" />
    </div>
  )
}
