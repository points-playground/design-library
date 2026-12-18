import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Badge, type BadgeTone } from "./badge"

export const meta: DemoMeta = {
  slug: "badge",
  name: "Badge",
  category: "Primitives",
  description: "A short status label. Highlight marks what is new, positive confirms a real result, secondary flags a find, tag names a source.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  behaviors: ["renderElement"],
  keyboard: [],
  controls: {
    label: { type: "text", label: "Label", default: "Filed today" },
    tone: {
      type: "select",
      label: "Tone",
      options: ["highlight", "positive", "neutral", "secondary", "tag", "accent"],
      default: "highlight",
    },
    size: { type: "select", label: "Size", options: ["sm", "md"], default: "md" },
    shape: { type: "select", label: "Shape", options: ["rounded", "pill"], default: "rounded" },
    mono: { type: "boolean", label: "Monospace", default: false },
    dot: { type: "boolean", label: "Status dot", default: false },
  },
  code: (v) =>
    `<Badge tone="${str(v, "tone", "highlight")}" shape="${str(v, "shape", "rounded")}"${bool(v, "dot") ? " dot" : ""}>\n  ${str(v, "label")}\n</Badge>`,
}

export function Demo({ values }: DemoProps) {
  return (
    <Badge
      tone={str(values, "tone", "highlight") as BadgeTone}
      size={str(values, "size", "md") as "sm" | "md"}
      shape={str(values, "shape", "rounded") as "rounded" | "pill"}
      mono={bool(values, "mono")}
      dot={bool(values, "dot")}
    >
      {str(values, "label", "Filed today")}
    </Badge>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-row">
      <Badge tone="highlight">Filed today</Badge>
      <Badge tone="positive">Owner matched</Badge>
      <Badge tone="secondary" shape="pill">
        High-value find
      </Badge>
      <Badge tone="tag">GovDeals</Badge>
    </div>
  )
}
