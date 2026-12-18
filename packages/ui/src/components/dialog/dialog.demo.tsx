import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { Dialog, DialogClose, type DialogSize } from "./dialog"

export const meta: DemoMeta = {
  slug: "dialog",
  name: "Dialog",
  category: "Overlays and feedback",
  description: "A focused task over the page. Traps Tab, closes on Escape and returns focus to its trigger. Confirming buttons carry data-agent-confirm so an agent has to ask first.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/dialog"],
  behaviors: ["createPopup", "focus trap", "focus return"],
  keyboard: [
    { keys: "Enter or Space", action: "Opens the dialog from its trigger" },
    { keys: "Tab and Shift+Tab", action: "Cycle inside the dialog" },
    { keys: "Escape", action: "Closes it and returns focus to the trigger" },
  ],
  controls: {
    title: { type: "text", label: "Title", default: "Send $12,894 to the Hale family?" },
    size: { type: "select", label: "Size", options: ["sm", "md", "lg"], default: "md" },
    description: { type: "boolean", label: "Description", default: true },
  },
  code: (v) =>
    `<Dialog\n  title="${str(v, "title")}"\n  size="${str(v, "size", "md")}"\n  trigger={<Button>Send the settlement</Button>}\n  footer={<>\n    <DialogClose>Cancel</DialogClose>\n    <DialogClose variant="primary" value="confirm" data-agent-confirm="Pays the family">\n      Send it now\n    </DialogClose>\n  </>}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [result, setResult] = useState("Nothing sent yet")
  return (
    <div className="pp-demo-stack">
      <Dialog
        title={str(values, "title", "Send $12,894 to the Hale family?")}
        size={str(values, "size", "md") as DialogSize}
        description={
          bool(values, "description", true)
            ? "Square sales sync by item name, so the Hales get a line for every piece instead of a single total."
            : undefined
        }
        trigger={<Button>Send the settlement</Button>}
        onOpenChange={(open, details) => {
          if (!open) setResult(details.returnValue === "confirm" ? "Settlement sent, Sunday 9:04 PM" : "Kept as a draft")
        }}
        footer={
          <>
            <DialogClose>Cancel</DialogClose>
            <DialogClose variant="primary" value="confirm" data-agent-confirm="Pays $12,894 to the Hale family">
              Send it now
            </DialogClose>
          </>
        }
      >
        <dl className="pp-dialog-ledger">
          <div>
            <dt>Family, 70%</dt>
            <dd className="pp-mono">$12,894</dd>
          </div>
          <div>
            <dt>Your fee, 30%</dt>
            <dd className="pp-mono">$5,526</dd>
          </div>
        </dl>
      </Dialog>
      <output className="pp-dialog-demo-status">
        {result}
      </output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <Dialog
      title="Send $12,894 to the Hale family?"
      trigger={<Button size="sm">Send the settlement</Button>}
      footer={<DialogClose>Cancel</DialogClose>}
    />
  )
}
