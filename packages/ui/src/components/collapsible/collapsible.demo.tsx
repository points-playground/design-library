import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Collapsible, type CollapsibleVariant } from "./collapsible"

export const meta: DemoMeta = {
  slug: "collapsible",
  name: "Collapsible",
  category: "Data and product patterns",
  description: "Shows and hides one panel under a full-width trigger, like the fee breakdown on an auction lot. The chevron turns when open and the panel height animates.",
  usedBy: ["iron-sniper", "estate-comp", "park-slip-maps"],
  uiSdk: ["@ui-sdk/react/collapsible"],
  behaviors: ["disclosure", "height animation"],
  keyboard: [
    { keys: "Enter or Space", action: "Opens or closes the panel, focus stays on the trigger" },
    { keys: "Tab", action: "Moves from the trigger into an open panel" },
  ],
  controls: {
    trigger: { type: "text", label: "Trigger", default: "How the $29,150 all-in is built" },
    variant: { type: "select", label: "Variant", options: ["bordered", "plain"], default: "bordered" },
    defaultOpen: { type: "boolean", label: "Starts open", default: false },
  },
  code: (v) =>
    `<Collapsible\n  variant="${str(v, "variant", "bordered")}"${bool(v, "defaultOpen") ? "\n  defaultOpen" : ""}\n  trigger="${str(v, "trigger")}"\n>\n  ...\n</Collapsible>`,
}

function FeeRows() {
  return (
    <dl className="pp-collapsible-demo-rows">
      <div>
        <dt>Hammer price, 2016 Bobcat S650</dt>
        <dd className="pp-mono">$25,000</dd>
      </div>
      <div>
        <dt>Buyer fee, 12%</dt>
        <dd className="pp-mono">$3,000</dd>
      </div>
      <div>
        <dt>Haul to Columbus, 38 miles</dt>
        <dd className="pp-mono">$1,150</dd>
      </div>
    </dl>
  )
}

export function Demo({ values }: DemoProps) {
  return (
    <div className="pp-collapsible-demo">
      <Collapsible
        key={String(bool(values, "defaultOpen"))}
        variant={str(values, "variant", "bordered") as CollapsibleVariant}
        defaultOpen={bool(values, "defaultOpen")}
        trigger={str(values, "trigger", "How the $29,150 all-in is built")}
      >
        <FeeRows />
      </Collapsible>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <Collapsible variant="bordered" trigger="Fee breakdown">
      <FeeRows />
    </Collapsible>
  )
}
