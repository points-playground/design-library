import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Separator } from "./separator"

export const meta: DemoMeta = {
  slug: "separator",
  name: "Separator",
  category: "Primitives",
  description: "Divides content with a cool hairline, a strong ink rule, or the double rule that closes the Estate Comp masthead.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/separator"],
  keyboard: [],
  controls: {
    variant: { type: "select", label: "Variant", options: ["hairline", "strong", "double"], default: "double" },
    orientation: { type: "select", label: "Orientation", options: ["horizontal", "vertical"], default: "horizontal" },
  },
  code: (v) => `<Separator variant="${str(v, "variant", "double")}" orientation="${str(v, "orientation", "horizontal")}" />`,
}

export function Demo({ values }: DemoProps) {
  const vertical = str(values, "orientation") === "vertical"
  const variant = str(values, "variant", "double") as "hairline" | "strong" | "double"
  return vertical ? (
    <div className="pp-demo-row" style={{ height: 48 }}>
      <span>Furniture</span>
      <Separator orientation="vertical" variant={variant} />
      <span>Glass and Pyrex</span>
      <Separator orientation="vertical" variant={variant} />
      <span>Ceramics</span>
    </div>
  ) : (
    <div className="pp-demo-stack" style={{ width: 360 }}>
      <span className="pp-display" style={{ fontSize: 28, textAlign: "center" }}>
        Estate Comp
      </span>
      <Separator variant={variant} />
      <span style={{ color: "var(--pp-ink-2)", fontSize: 14 }}>Sale 214 at 88 Oak St, Columbus, Ohio</span>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-stack" style={{ width: 220 }}>
      <Separator />
      <Separator variant="strong" />
      <Separator variant="double" />
    </div>
  )
}
