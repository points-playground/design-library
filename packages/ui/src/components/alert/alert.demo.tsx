import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { Alert, type AlertTone } from "./alert"

const COPY: Record<AlertTone, { title: string; body: string }> = {
  info: {
    title: "Travis County posts filings at 6 PM",
    body: "New restaurant permits for Austin land in your 7 AM text tomorrow.",
  },
  positive: {
    title: "Owner matched",
    body: "Maria Delgado is the filer on Casa Brava. Her phone and email are on the lead.",
  },
  warning: {
    title: "Buyer fee changed",
    body: "Ohio Equipment Auctions raised its fee to 12% for the Columbus sale on Thursday.",
  },
  danger: {
    title: "Square sync failed",
    body: "Lots 41 to 58 from the Hale estate did not sync. Reconnect Square to retry.",
  },
}

export const meta: DemoMeta = {
  slug: "alert",
  name: "Alert",
  category: "Overlays and feedback",
  description: "An inline status banner for info, a confirmed result, a warning or a failure. Can carry one action and a dismiss button, and announce itself through aria-live when it appears.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  behaviors: ["aria-live announcement"],
  keyboard: [
    { keys: "Tab", action: "Moves to the action, then the dismiss button" },
    { keys: "Enter or Space", action: "Dismisses the alert from its dismiss button" },
  ],
  controls: {
    tone: { type: "select", label: "Tone", options: ["info", "positive", "warning", "danger"], default: "info" },
    title: { type: "boolean", label: "Title", default: true },
    action: { type: "boolean", label: "Action", default: false },
    dismissible: { type: "boolean", label: "Dismissible", default: true },
  },
  code: (v) => {
    const tone = str(v, "tone", "info") as AlertTone
    const title = bool(v, "title", true) ? `\n  title="${COPY[tone].title}"` : ""
    const action = bool(v, "action") ? `\n  action={<Button size="sm" variant="secondary">Review</Button>}` : ""
    const dismiss = bool(v, "dismissible", true) ? `\n  onDismiss={() => setOpen(false)}` : ""
    return `<Alert\n  tone="${tone}"${title}${action}${dismiss}\n>\n  ${COPY[tone].body}\n</Alert>`
  },
}

export function Demo({ values }: DemoProps) {
  const [dismissed, setDismissed] = useState(false)
  const tone = str(values, "tone", "info") as AlertTone
  if (dismissed) {
    return (
      <Button variant="secondary" size="sm" onClick={() => setDismissed(false)}>
        Show the alert again
      </Button>
    )
  }
  return (
    <div className="pp-alert-demo">
      <Alert
        tone={tone}
        title={bool(values, "title", true) ? COPY[tone].title : undefined}
        action={
          bool(values, "action") ? (
            <Button size="sm" variant="secondary">
              Review
            </Button>
          ) : undefined
        }
        onDismiss={bool(values, "dismissible", true) ? () => setDismissed(true) : undefined}
      >
        {COPY[tone].body}
      </Alert>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-stack">
      <Alert tone="positive" title="Owner matched" />
      <Alert tone="warning" title="Buyer fee changed to 12%" />
    </div>
  )
}
