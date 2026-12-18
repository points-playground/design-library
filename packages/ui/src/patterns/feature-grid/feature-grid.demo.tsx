import { BellRing, FileSearch, Map, MessageSquareText, ShieldCheck, UserRoundSearch } from "lucide-react"
import { num, str, type DemoMeta, type DemoProps } from "../../demo"
import { FeatureGrid, type FeatureGridItem, type FeatureGridMarker } from "./feature-grid"

export const meta: DemoMeta = {
  slug: "feature-grid",
  name: "Feature grid",
  category: "Data and product patterns",
  description: "An editorial two or three column section of numbered steps or icon-led features under thin rules, for standalone landing pages.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    marker: { type: "select", label: "Marker", options: ["number", "icon", "none"], default: "number" },
    columns: { type: "number", label: "Columns", default: 3, min: 2, max: 3 },
  },
  code: (v) =>
    `<FeatureGrid\n  heading="How Opening Radar works"\n  columns={${num(v, "columns", 3)}}\n  marker="${str(v, "marker", "number")}"\n  items={[\n    { id: "read", title: "We read the filings", description: "Every TABC and city permit filing, each morning.", icon: FileSearch },\n  ]}\n/>`,
}

const ITEMS: FeatureGridItem[] = [
  { id: "read", icon: FileSearch, title: "We read the filings", description: "Every new TABC license and city permit in your metro, each morning before 7 AM." },
  { id: "match", icon: UserRoundSearch, title: "We find the owner", description: "Filings are matched to a named owner with a phone or email you can actually reach." },
  { id: "alert", icon: BellRing, title: "You hear first", description: "A short morning email or text lists who filed, where, and when they plan to open." },
  { id: "notes", icon: MessageSquareText, title: "Notes stay together", description: "Calls, texts and follow-ups sit on one timeline per opening." },
  { id: "proof", icon: Map, title: "Share a proof page", description: "Send a private link that shows a prospect their own metro, live." },
  { id: "honest", icon: ShieldCheck, title: "Public records only", description: "Every fact links back to the filing it came from." },
]

export function Demo({ values }: DemoProps) {
  const columns = num(values, "columns", 3) === 2 ? 2 : 3
  return (
    <div style={{ width: "100%", maxWidth: 1040 }}>
      <FeatureGrid
        heading="How Opening Radar works"
        description="From a public filing to a first conversation, without the spreadsheet."
        columns={columns}
        marker={str(values, "marker", "number") as FeatureGridMarker}
        items={columns === 2 ? ITEMS.slice(0, 4) : ITEMS}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <FeatureGrid headingLevel={3} columns={2} items={[{ id: "read", title: "Read", description: "Every filing." }, { id: "match", title: "Match", description: "A real owner." }]} />
    </div>
  )
}
