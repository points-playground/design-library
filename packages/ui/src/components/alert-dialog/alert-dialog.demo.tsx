import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { AlertDialog, type AlertDialogTone } from "./alert-dialog"

export const meta: DemoMeta = {
  slug: "alert-dialog",
  name: "Alert dialog",
  category: "Overlays and feedback",
  description: "Asks for a yes before something destructive, like releasing a booked slip. Cancel takes focus first, Escape cancels, and an async confirm keeps the dialog open until it finishes.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/alert-dialog"],
  behaviors: ["createPopup", "focus trap", "focus return", "async action"],
  keyboard: [
    { keys: "Enter or Space", action: "Opens the dialog from its trigger, with focus on Cancel" },
    { keys: "Tab and Shift+Tab", action: "Move between Cancel and the confirm button" },
    { keys: "Escape", action: "Cancels and returns focus to the trigger" },
  ],
  controls: {
    title: { type: "text", label: "Title", default: "Release slip B-14 for March 8 to 12?" },
    confirmLabel: { type: "text", label: "Confirm label", default: "Release slip" },
    tone: { type: "select", label: "Tone", options: ["danger", "default"], default: "danger" },
    description: { type: "boolean", label: "Description", default: true },
  },
  code: (v) =>
    `<AlertDialog\n  tone="${str(v, "tone", "danger")}"\n  title="${str(v, "title")}"\n  confirmLabel="${str(v, "confirmLabel", "Delete")}"\n  trigger={<Button variant="secondary">Release slip</Button>}\n  onConfirm={releaseSlip}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [result, setResult] = useState("Slip B-14 is held for the Ruiz party")
  return (
    <div className="pp-demo-stack">
      <AlertDialog
        tone={str(values, "tone", "danger") as AlertDialogTone}
        title={str(values, "title", "Release slip B-14 for March 8 to 12?")}
        description={
          bool(values, "description", true)
            ? "The Ruiz party loses the hold and their $180 deposit is refunded. Pilot House Marina can rebook the slip right away."
            : undefined
        }
        confirmLabel={str(values, "confirmLabel", "Release slip")}
        cancelLabel="Keep the hold"
        trigger={<Button variant="secondary">Release slip</Button>}
        pendingAnnouncement="Releasing slip B-14"
        onConfirm={() => new Promise<void>((resolve) => setTimeout(resolve, 700))}
        onOpenChange={(open, details) => {
          if (!open) setResult(details.returnValue === "confirm" ? "Slip B-14 released, deposit refunded" : "Hold kept")
        }}
      />
      <output className="pp-alert-dialog-demo-status">{result}</output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <AlertDialog
      title="Release slip B-14 for March 8 to 12?"
      confirmLabel="Release slip"
      trigger={<Button size="sm" variant="secondary">Release slip</Button>}
    />
  )
}
