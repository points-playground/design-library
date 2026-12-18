import { Download, Phone, Printer } from "lucide-react"
import { num, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { Tooltip } from "./tooltip"

type Side = "top" | "bottom" | "left" | "right"

export const meta: DemoMeta = {
  slug: "tooltip",
  name: "Tooltip",
  category: "Overlays and feedback",
  description: "Names an icon-only button or adds a short hint, on hover and on keyboard focus. Plain text only; anything interactive belongs in a popover.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/tooltip"],
  behaviors: ["createPopup", "hover intent"],
  keyboard: [
    { keys: "Tab", action: "Focusing the trigger shows the tooltip" },
    { keys: "Escape", action: "Hides it while focus stays on the trigger" },
  ],
  controls: {
    content: { type: "text", label: "Hint", default: "Export the 14 Austin filings as CSV" },
    side: { type: "select", label: "Side", options: ["top", "bottom", "right", "left"], default: "top" },
    delay: { type: "number", label: "Delay (ms)", default: 400, min: 0, max: 1200, step: 100 },
  },
  code: (v) =>
    `<Tooltip content="${str(v, "content")}" side="${str(v, "side", "top")}">\n  <Button variant="secondary" aria-label="Export CSV">\n    <Download aria-hidden="true" />\n  </Button>\n</Tooltip>`,
}

export function Demo({ values }: DemoProps) {
  const side = str(values, "side", "top") as Side
  const delay = num(values, "delay", 400)
  return (
    <div className="pp-demo-row">
      <Tooltip content={str(values, "content", "Export the 14 Austin filings as CSV")} side={side} delay={delay}>
        <Button variant="secondary" className="pp-tooltip-icon-button">
          <Download aria-hidden="true" />
        </Button>
      </Tooltip>
      <Tooltip content="Call Maria Delgado" side={side} delay={delay}>
        <Button variant="secondary" className="pp-tooltip-icon-button">
          <Phone aria-hidden="true" />
        </Button>
      </Tooltip>
      <Tooltip content="Print Square tags for the next house" side={side} delay={delay}>
        <Button variant="secondary" className="pp-tooltip-icon-button">
          <Printer aria-hidden="true" />
        </Button>
      </Tooltip>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <Tooltip content="Export CSV">
      <Button variant="secondary" size="sm" className="pp-tooltip-icon-button">
        <Download aria-hidden="true" />
      </Button>
    </Tooltip>
  )
}
