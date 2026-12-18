import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { Skeleton, SkeletonGroup } from "./skeleton"

export const meta: DemoMeta = {
  slug: "skeleton",
  name: "Skeleton",
  category: "Overlays and feedback",
  description: "A flat gray placeholder in the shape of content that is still loading, with a gentle pulse that stops under reduced motion. Hidden from screen readers; the group around it says what is loading.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  behaviors: ["renderElement", "aria-busy"],
  keyboard: [],
  controls: {
    label: { type: "text", label: "Loading label", default: "Austin filings" },
    lines: { type: "number", label: "Text lines", default: 2, min: 1, max: 5 },
    avatar: { type: "boolean", label: "Avatar circle", default: true },
    media: { type: "boolean", label: "Media block", default: false },
  },
  code: (v) =>
    `<SkeletonGroup label="${str(v, "label")}">\n${bool(v, "avatar", true) ? `  <Skeleton shape="circle" width={40} />\n` : ""}  <Skeleton lines={${num(v, "lines", 2)}} />\n${bool(v, "media") ? `  <Skeleton shape="rect" height={120} />\n` : ""}</SkeletonGroup>`,
}

export function Demo({ values }: DemoProps) {
  const lines = num(values, "lines", 2)
  const avatar = bool(values, "avatar", true)
  return (
    <SkeletonGroup label={str(values, "label", "Austin filings")} className="pp-skeleton-demo">
      {[1, 2, 3].map((row) => (
        <div className="pp-skeleton-demo-row" key={row}>
          {avatar && <Skeleton shape="circle" width={40} />}
          <Skeleton lines={lines} />
        </div>
      ))}
      {bool(values, "media") && <Skeleton shape="rect" height={120} />}
    </SkeletonGroup>
  )
}

export function MatrixPreview() {
  return (
    <SkeletonGroup label="Austin filings">
      <div className="pp-skeleton-demo-row">
        <Skeleton shape="circle" width={32} />
        <Skeleton lines={2} />
      </div>
    </SkeletonGroup>
  )
}
