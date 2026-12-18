import { ArrowRight } from "lucide-react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button, type ButtonSize, type ButtonVariant } from "./button"

export const meta: DemoMeta = {
  slug: "button",
  name: "Button",
  category: "Primitives",
  description: "Runs an action. Returns a promise to stay pending, keeps focus when disabled, and takes the theme's accent or its single call to action.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [
    { keys: "Enter or Space", action: "Presses the button" },
    { keys: "Tab", action: "Moves to the next control, disabled buttons included when focusable" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Start a free week" },
    variant: { type: "select", label: "Variant", options: ["primary", "cta", "secondary", "ghost"], default: "primary" },
    size: { type: "select", label: "Size", options: ["sm", "md", "lg"], default: "md" },
    icon: { type: "boolean", label: "Trailing icon", default: false },
    disabled: { type: "boolean", label: "Disabled", default: false },
    pending: { type: "boolean", label: "Slow action", default: false },
  },
  code: (v) =>
    `<Button variant="${str(v, "variant", "primary")}" size="${str(v, "size", "md")}"${bool(v, "disabled") ? " disabled" : ""}>\n  ${str(v, "label")}\n</Button>`,
}

export function Demo({ values }: DemoProps) {
  const pending = bool(values, "pending")
  return (
    <Button
      variant={str(values, "variant", "primary") as ButtonVariant}
      size={str(values, "size", "md") as ButtonSize}
      disabled={bool(values, "disabled")}
      focusableWhenDisabled
      onClick={pending ? () => new Promise((resolve) => setTimeout(resolve, 1600)) : undefined}
    >
      {({ pending: busy }) => (
        <>
          <span>{busy ? "Working" : str(values, "label", "Start a free week")}</span>
          {bool(values, "icon") && <ArrowRight aria-hidden="true" />}
        </>
      )}
    </Button>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-row">
      <Button>Start a free week</Button>
      <Button variant="secondary">Export CSV</Button>
      <Button variant="cta" size="sm">
        Lock Slip 42
      </Button>
    </div>
  )
}
