import { num, str, type DemoMeta, type DemoProps } from "../../demo"
import { Avatar } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { HoverCard } from "./hover-card"

type Side = "top" | "bottom" | "left" | "right"
type Align = "start" | "center" | "end"

export const meta: DemoMeta = {
  slug: "hover-card",
  name: "Hover card",
  category: "Overlays and feedback",
  description: "Previews where a link goes when someone rests on it or tabs to it, like an owner's card from a filings table. The link still navigates, and everything in the card lives on the linked page too.",
  usedBy: ["opening-radar", "estate-comp"],
  uiSdk: ["@ui-sdk/react/hover-card"],
  behaviors: ["createPopup", "anchored placement", "hover intent"],
  keyboard: [
    { keys: "Tab", action: "Focusing the link opens the card after the delay" },
    { keys: "Enter", action: "Follows the link" },
    { keys: "Escape", action: "Closes the card and keeps focus on the link" },
  ],
  controls: {
    side: { type: "select", label: "Side", options: ["bottom", "top", "right", "left"], default: "bottom" },
    align: { type: "select", label: "Align", options: ["start", "center", "end"], default: "start" },
    width: { type: "number", label: "Width", default: 320, min: 240, max: 420, step: 20 },
    openDelay: { type: "number", label: "Open delay (ms)", default: 500, min: 0, max: 1200, step: 100 },
  },
  code: (v) =>
    `<HoverCard\n  side="${str(v, "side", "bottom")}"\n  align="${str(v, "align", "start")}"\n  width={${num(v, "width", 320)}}\n  openDelay={${num(v, "openDelay", 500)}}\n  trigger={<a href="/owners/maria-delgado">Maria Delgado</a>}\n>\n  <OwnerCard owner="maria-delgado" />\n</HoverCard>`,
}

function OwnerCard() {
  return (
    <>
      <div className="pp-hover-card-owner">
        <Avatar name="Maria Delgado" size="md" />
        <div>
          <p className="pp-hover-card-owner-name">Maria Delgado</p>
          <p className="pp-hover-card-owner-meta">Oak Street Hospitality LLC, Austin</p>
        </div>
      </div>
      <dl className="pp-hover-card-owner-facts">
        <div>
          <dt>Filings in Travis County</dt>
          <dd className="pp-mono">3</dd>
        </div>
        <div>
          <dt>Latest</dt>
          <dd>Casa Brava, East 6th</dd>
        </div>
        <div>
          <dt>Contact</dt>
          <dd>
            <Badge tone="positive" size="sm">
              Phone and email
            </Badge>
          </dd>
        </div>
      </dl>
    </>
  )
}

function OwnerLink({ values }: { values?: DemoProps["values"] }) {
  return (
    <HoverCard
      side={(values ? str(values, "side", "bottom") : "bottom") as Side}
      align={(values ? str(values, "align", "start") : "start") as Align}
      width={values ? num(values, "width", 320) : 320}
      openDelay={values ? num(values, "openDelay", 500) : 500}
      trigger={
        <a className="pp-hover-card-link" href="#owner-maria-delgado">
          Maria Delgado
        </a>
      }
    >
      <OwnerCard />
    </HoverCard>
  )
}

export function Demo({ values }: DemoProps) {
  return (
    <table className="pp-hover-card-demo-table">
      <thead>
        <tr>
          <th>Restaurant</th>
          <th>Owner</th>
          <th>Filed</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Casa Brava</td>
          <td>
            <OwnerLink values={values} />
          </td>
          <td>Dec 16</td>
        </tr>
        <tr>
          <td>Little Ember Pizza</td>
          <td>Jordan Pike</td>
          <td>Dec 16</td>
        </tr>
      </tbody>
    </table>
  )
}

export function MatrixPreview() {
  return <OwnerLink />
}
