import { CalloutPanel } from "../../patterns/callout-panel/callout-panel"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { KeyValueList, type KeyValueItem } from "./key-value-list"

export const meta: DemoMeta = {
  slug: "key-value-list",
  name: "Key value list",
  category: "Data and product patterns",
  description: "Labelled facts and money lines in a real description list. Hairlines between rows, a firmer rule above the total, and an inverse tone for deep panels.",
  usedBy: ["opening-radar", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    tone: { type: "select", label: "Tone", options: ["default", "inverse"], default: "default" },
    align: { type: "select", label: "Align values", options: ["end", "start"], default: "end" },
    density: { type: "select", label: "Density", options: ["comfortable", "compact"], default: "comfortable" },
    mono: { type: "boolean", label: "Mono values", default: true },
    total: { type: "boolean", label: "Total row", default: true },
  },
  code: (v) =>
    `<KeyValueList\n  tone="${str(v, "tone", "default")}"\n  align="${str(v, "align", "end")}"${bool(v, "mono", true) ? "\n  mono" : ""}\n  items={[\n    { id: "nights", label: "3 nights at $186", value: "$558" },\n    { id: "lock", label: "Slip lock", value: "$25" },\n    { id: "total", label: "Total", value: "$583", emphasis: true },\n  ]}\n/>`,
}

const booking: KeyValueItem[] = [
  { id: "nights", label: "3 nights at $186", value: "$558" },
  { id: "power", label: "Shore power, 50 amp", value: "$36" },
  { id: "lock", label: "Slip lock", value: "$25" },
]

const settlement: KeyValueItem[] = [
  { id: "gross", label: "Square sales, 212 lots", value: "$18,420" },
  { id: "fee", label: "Your fee, 30%", value: "$5,526" },
]

export function Demo({ values }: DemoProps) {
  const inverse = str(values, "tone", "default") === "inverse"
  const total = bool(values, "total", true)
  const items = inverse
    ? [...settlement, ...(total ? [{ id: "family", label: "Paid to the Hale family", value: "$12,894", emphasis: true }] : [])]
    : [...booking, ...(total ? [{ id: "total", label: "Total", value: "$619", emphasis: true }] : [])]
  const list = (
    <KeyValueList
      items={items}
      tone={inverse ? "inverse" : "default"}
      align={str(values, "align", "end") as "start" | "end"}
      density={str(values, "density", "comfortable") as "comfortable" | "compact"}
      mono={bool(values, "mono", true)}
    />
  )
  return (
    <div style={{ maxWidth: 380, width: "100%" }}>
      {inverse ? (
        <CalloutPanel tone="deep" title="Hale family settlement">
          {list}
        </CalloutPanel>
      ) : (
        list
      )}
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ maxWidth: 240, width: "100%" }}>
      <KeyValueList
        mono
        density="compact"
        items={[
          { id: "nights", label: "3 nights at $186", value: "$558" },
          { id: "lock", label: "Slip lock", value: "$25" },
          { id: "total", label: "Total", value: "$583", emphasis: true },
        ]}
      />
    </div>
  )
}
