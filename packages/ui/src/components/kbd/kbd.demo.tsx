import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Kbd, KbdCombo, type KbdSize } from "./kbd"

export const meta: DemoMeta = {
  slug: "kbd",
  name: "Kbd",
  category: "Primitives",
  description: "A keycap for shortcuts in help text, menus and tooltips. KbdCombo joins several keys with a thin plus sign.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  behaviors: ["renderElement"],
  keyboard: [],
  controls: {
    combo: { type: "text", label: "Keys, comma separated", default: "Ctrl, K" },
    size: { type: "select", label: "Size", options: ["sm", "md"], default: "md" },
  },
  code: (v) => {
    const keys = str(v, "combo", "Ctrl, K")
      .split(",")
      .map((key) => `"${key.trim()}"`)
      .join(", ")
    return `<KbdCombo size="${str(v, "size", "md")}" keys={[${keys}]} />`
  },
}

export function Demo({ values }: DemoProps) {
  const size = str(values, "size", "md") as KbdSize
  const keys = str(values, "combo", "Ctrl, K")
    .split(",")
    .map((key) => key.trim())
    .filter(Boolean)
  return (
    <dl className="pp-kbd-demo-list">
      <dt>
        <KbdCombo size={size} keys={keys} />
      </dt>
      <dd>Search Austin filings by owner or address</dd>
      <dt>
        <Kbd size={size}>J</Kbd>
      </dt>
      <dd>Next lot in the Columbus auction</dd>
      <dt>
        <KbdCombo size={size} keys={["Shift", "B"]} />
      </dt>
      <dd>Book the selected slip</dd>
    </dl>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-row">
      <KbdCombo keys={["Ctrl", "K"]} />
      <Kbd>Esc</Kbd>
      <Kbd size="sm">J</Kbd>
    </div>
  )
}
