import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { Popover } from "./popover"

type Side = "top" | "bottom" | "left" | "right"
type Align = "start" | "center" | "end"

export const meta: DemoMeta = {
  slug: "popover",
  name: "Popover",
  category: "Overlays and feedback",
  description: "Explains or edits something beside its trigger, like how an all-in auction price is built. Flips away from edges and closes on Escape or an outside press.",
  usedBy: ["iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/popover"],
  behaviors: ["createPopup", "anchored placement"],
  keyboard: [
    { keys: "Enter or Space", action: "Opens the popover and moves focus into it" },
    { keys: "Escape", action: "Closes it and returns focus to the trigger" },
  ],
  controls: {
    side: { type: "select", label: "Side", options: ["bottom", "top", "right", "left"], default: "bottom" },
    align: { type: "select", label: "Align", options: ["start", "center", "end"], default: "start" },
    breakdown: { type: "boolean", label: "Price breakdown", default: true },
  },
  code: (v) =>
    `<Popover\n  side="${str(v, "side", "bottom")}"\n  align="${str(v, "align", "start")}"\n  title="All-in with fee"\n  trigger={<Button variant="secondary">$29,150 all-in</Button>}\n>\n  ...\n</Popover>`,
}

function Breakdown() {
  return (
    <dl className="pp-popover-rows">
      <div>
        <dt>Winning bid</dt>
        <dd className="pp-mono">$26,500</dd>
      </div>
      <div>
        <dt>GovDeals buyer fee, 10%</dt>
        <dd className="pp-mono">$2,650</dd>
      </div>
      <div>
        <dt>All-in</dt>
        <dd className="pp-mono">$29,150</dd>
      </div>
    </dl>
  )
}

export function Demo({ values }: DemoProps) {
  return (
    <Popover
      side={str(values, "side", "bottom") as Side}
      align={str(values, "align", "start") as Align}
      title="All-in with fee"
      description="2019 Cat 259D, GovDeals, closes Thursday at 2 PM"
      trigger={<Button variant="secondary">$29,150 all-in</Button>}
    >
      {bool(values, "breakdown", true) && <Breakdown />}
    </Popover>
  )
}

export function MatrixPreview() {
  return (
    <Popover
      title="All-in with fee"
      trigger={
        <Button variant="secondary" size="sm">
          $29,150 all-in
        </Button>
      }
    >
      <Breakdown />
    </Popover>
  )
}
