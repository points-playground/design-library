import { Bell, Bookmark, Ellipsis, MapPin, Share2, X } from "lucide-react"
import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { IconButton, type IconButtonShape, type IconButtonSize, type IconButtonVariant } from "./icon-button"

export const meta: DemoMeta = {
  slug: "icon-button",
  name: "Icon Button",
  category: "Primitives",
  description: "A square or round button that shows only an icon. Its accessible name is required, so a bookmark or close control always says what it does.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [
    { keys: "Enter or Space", action: "Presses the button" },
    { keys: "Tab", action: "Moves to the next control, disabled buttons included when focusable" },
  ],
  controls: {
    label: { type: "text", label: "Accessible name", default: "Watch Lot 214" },
    variant: { type: "select", label: "Variant", options: ["secondary", "ghost", "primary", "inverse"], default: "secondary" },
    size: { type: "select", label: "Size", options: ["sm", "md", "lg"], default: "md" },
    shape: { type: "select", label: "Shape", options: ["square", "circle"], default: "square" },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<IconButton\n  aria-label="${str(v, "label")}"\n  icon={Bell}\n  variant="${str(v, "variant", "secondary")}"\n  size="${str(v, "size", "md")}"\n  shape="${str(v, "shape", "square")}"${bool(v, "disabled") ? "\n  disabled\n  focusableWhenDisabled" : ""}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [presses, setPresses] = useState(0)
  const variant = str(values, "variant", "secondary") as IconButtonVariant
  const button = (
    <IconButton
      aria-label={str(values, "label", "Watch Lot 214")}
      icon={Bell}
      variant={variant}
      size={str(values, "size", "md") as IconButtonSize}
      shape={str(values, "shape", "square") as IconButtonShape}
      disabled={bool(values, "disabled")}
      focusableWhenDisabled
      onClick={() => setPresses((count) => count + 1)}
    />
  )
  return (
    <div className="pp-demo-stack">
      {variant === "inverse" ? <div className="pp-icon-button-demo-band">{button}</div> : button}
      <output className="pp-icon-button-demo-status">
        {presses === 0 ? "No alerts set for Lot 214 yet" : `Alert set for Lot 214, pressed ${presses} ${presses === 1 ? "time" : "times"}`}
      </output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-row">
      <IconButton aria-label="Save Pilot House Marina" icon={Bookmark} />
      <IconButton aria-label="Show slip on map" icon={MapPin} variant="primary" />
      <IconButton aria-label="Share the Hale lot list" icon={Share2} variant="ghost" shape="circle" />
      <IconButton aria-label="More actions" icon={Ellipsis} size="sm" />
      <IconButton aria-label="Close filing" icon={X} size="lg" variant="ghost" />
    </div>
  )
}
