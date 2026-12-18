import { useEffect, useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../button/button"
import { Toaster, createToaster } from "./toast"

export const meta: DemoMeta = {
  slug: "toast",
  name: "Toast",
  category: "Overlays and feedback",
  description: "Says something happened without taking focus: a text sent, a slip held, a settlement paid. Stacks, pauses on hover and focus, and offers one action like Undo.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/toast"],
  behaviors: ["announce", "swipe to dismiss", "timer pause on focus"],
  keyboard: [
    { keys: "F6", action: "Moves focus to the newest toast and back" },
    { keys: "Tab", action: "Moves through the toasts and their buttons" },
    { keys: "Escape", action: "Dismisses the focused toast" },
  ],
  controls: {
    tone: { type: "select", label: "Tone", options: ["success", "info", "warning", "error"], default: "success" },
    title: { type: "text", label: "Title", default: "Slip 42 held until Feb 9" },
    action: { type: "boolean", label: "Undo action", default: true },
  },
  code: (v) =>
    `// once, near the app root\n<Toaster />\n\ntoast.${str(v, "tone", "success")}("${str(v, "title")}", {\n  description: "Carla Reyes will text you the gate code.",${bool(v, "action", true) ? `\n  action: { label: "Undo", onAction: release },` : ""}\n})`,
}

type Tone = "success" | "info" | "warning" | "error"

function useLocalToaster() {
  const [toaster] = useState(() => createToaster())
  useEffect(() => () => toaster.dismiss(), [toaster])
  return toaster
}

export function Demo({ values }: DemoProps) {
  const toaster = useLocalToaster()
  const tone = str(values, "tone", "success") as Tone
  const show = () =>
    toaster[tone](str(values, "title", "Slip 42 held until Feb 9"), {
      description: "Carla Reyes will text you the gate code.",
      action: bool(values, "action", true) ? { label: "Undo", onAction: () => {} } : undefined,
    })
  return (
    <>
      <Button onClick={show}>Lock Slip 42 for $25</Button>
      <Toaster toaster={toaster} />
    </>
  )
}

export function MatrixPreview() {
  const toaster = useLocalToaster()
  return (
    <>
      <Button size="sm" variant="secondary" onClick={() => toaster.success("Settlement sent to the Hale family")}>
        Show a toast
      </Button>
      <Toaster toaster={toaster} />
    </>
  )
}
