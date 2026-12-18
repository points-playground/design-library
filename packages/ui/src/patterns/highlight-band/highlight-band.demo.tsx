import { bool, num, str, type DemoMeta, type DemoProps } from "../../demo"
import { HighlightBand } from "./highlight-band"

export const meta: DemoMeta = {
  slug: "highlight-band",
  name: "Highlight band",
  category: "Data and product patterns",
  description: "A full-bleed solid band in the theme's contrast color behind a section heading, with white cards overlapping its lower edge.",
  usedBy: ["opening-radar", "iron-sniper"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    title: { type: "text", label: "Title", default: "Fourteen filings landed overnight. Eleven came with a cell number." },
    description: {
      type: "text",
      label: "Description",
      default: "Each license is traced through the Secretary of State to a person, then ranked by how soon their kitchen starts buying.",
    },
    overlapping: { type: "boolean", label: "Overlapping card", default: true },
    overlap: { type: "number", label: "Overlap (px)", default: 72, min: 0, max: 160, step: 8 },
  },
  code: (v) =>
    `<HighlightBand\n  title="${str(v, "title")}"\n  description="${str(v, "description")}"\n  overlap={${num(v, "overlap", 72)}}\n>\n  <SelectableTable ... />\n</HighlightBand>`,
}

function DemoCard() {
  return (
    <div className="pp-highlight-band-demo-card">
      <strong>New openings</strong>
      <span className="pp-mono">14</span>
    </div>
  )
}

export function Demo({ values }: DemoProps) {
  return (
    <HighlightBand
      title={str(values, "title")}
      description={str(values, "description") || undefined}
      overlap={num(values, "overlap", 72)}
    >
      {bool(values, "overlapping", true) ? <DemoCard /> : null}
    </HighlightBand>
  )
}

export function MatrixPreview() {
  return (
    <HighlightBand title="Fourteen filings landed overnight." overlap={32}>
      <DemoCard />
    </HighlightBand>
  )
}
