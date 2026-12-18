import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { Drawer, type DrawerSide } from "./drawer"

export const meta: DemoMeta = {
  slug: "drawer",
  name: "Drawer",
  category: "Overlays and feedback",
  description: "A sheet from an edge for detail beside a list, like the owner profile behind a selected filing. Drags closed, traps focus and returns it to the row that opened it.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/drawer"],
  behaviors: ["createPopup", "bindDrag", "focus trap", "focus return"],
  keyboard: [
    { keys: "Enter or Space", action: "Opens the drawer from its trigger" },
    { keys: "Tab and Shift+Tab", action: "Cycle inside the drawer" },
    { keys: "Escape", action: "Closes it and returns focus to the trigger" },
  ],
  controls: {
    side: { type: "select", label: "Side", options: ["right", "left", "bottom"], default: "right" },
    width: { type: "number", label: "Width", default: 420, min: 320, max: 560, step: 20 },
    note: { type: "boolean", label: "Dana's note", default: true },
  },
  code: (v) =>
    `<Drawer\n  side="${str(v, "side", "right")}"\n  width={${num(v, "width", 420)}}\n  title="Maria Delgado"\n  description="Owner of Oak Street Hospitality LLC"\n  trigger={<Button variant="secondary">Open owner profile</Button>}\n>\n  <OwnerProfile />\n</Drawer>`,
}

export function OwnerProfile({ note = true }: { note?: boolean }) {
  return (
    <>
      <div className="pp-owner-actions">
        <Button className="pp-owner-call">
          <span>Call Maria</span>
          <span className="pp-mono">(512) 555-0143</span>
        </Button>
        <Button variant="secondary">Text</Button>
      </div>
      <div className="pp-owner-permit">
        <span className="pp-owner-permit-mark" aria-hidden="true">
          MB
        </span>
        <div>
          <p className="pp-owner-permit-title">TABC MB-1184207</p>
          <p className="pp-owner-permit-note">Mixed beverage permit, filed Dec 16</p>
        </div>
      </div>
      <dl className="pp-owner-facts">
        <div>
          <dt>Concept</dt>
          <dd>Modern Mexican, 96 seats</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>1204 E 6th St, Austin</dd>
        </div>
        <div>
          <dt>Expected opening</dt>
          <dd>February 2027</dd>
        </div>
        <div>
          <dt>Cell</dt>
          <dd>
            <span className="pp-owner-verified">Verified by 3 sources</span>
          </dd>
        </div>
      </dl>
      {note && (
        <div className="pp-owner-note">
          <p className="pp-owner-note-title">Dana's note, Dec 14</p>
          <p>
            Signed the lease Nov 3. Kitchen quotes are due early January. She prefers texts after 4 PM and asked for a
            Toast demo with tablet ordering.
          </p>
        </div>
      )}
    </>
  )
}

export function Demo({ values }: DemoProps) {
  return (
    <Drawer
      side={str(values, "side", "right") as DrawerSide}
      width={num(values, "width", 420)}
      title="Maria Delgado"
      description="Owner of Oak Street Hospitality LLC"
      trigger={<Button variant="secondary">Open owner profile</Button>}
    >
      <OwnerProfile note={bool(values, "note", true)} />
    </Drawer>
  )
}

export function MatrixPreview() {
  return (
    <Drawer
      title="Maria Delgado"
      description="Owner of Oak Street Hospitality LLC"
      trigger={
        <Button variant="secondary" size="sm">
          Open owner profile
        </Button>
      }
    >
      <OwnerProfile />
    </Drawer>
  )
}
