import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../../components/button/button"
import { CalloutPanel, type CalloutTone } from "./callout-panel"

export const meta: DemoMeta = {
  slug: "callout-panel",
  name: "Callout panel",
  category: "Data and product patterns",
  description: "A named section for the one thing that matters next: a booking card, a settlement, a dockmaster or a note. Five tones, all on solid fills.",
  usedBy: ["opening-radar", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive", "@ui-sdk/react/button"],
  keyboard: [{ keys: "Tab", action: "Moves through the actions inside the panel" }],
  controls: {
    tone: { type: "select", label: "Tone", options: ["outline", "tint", "deep", "muted", "highlight"], default: "outline" },
  },
  code: (v) => {
    const tone = str(v, "tone", "outline")
    return `<CalloutPanel tone="${tone}" title="${titles[tone as CalloutTone]}"${tone === "tint" ? ' layout="row"' : ""}>\n  ...\n</CalloutPanel>`
  },
}

const titles: Record<CalloutTone, string> = {
  outline: "$186 a night, 3 nights",
  tint: "Carla Reyes runs the dock office",
  deep: "Paid to the Hale family",
  muted: "Dana's note, Dec 14",
  highlight: "TABC MB-1184207",
}

export function CalloutExample({ tone }: { tone: CalloutTone }) {
  switch (tone) {
    case "tint":
      return (
        <CalloutPanel
          tone="tint"
          layout="row"
          title={titles.tint}
          description="Dockmaster since 2014. She usually answers within ten minutes, VHF channel 16 or text."
          media={
            <span className="pp-callout-avatar" aria-hidden="true">
              CR
            </span>
          }
          actions={
            <Button variant="secondary" size="sm">
              Message Carla
            </Button>
          }
        />
      )
    case "deep":
      return (
        <CalloutPanel
          tone="deep"
          title={titles.deep}
          description="Square sales sync by item name, so the Hales get a line for every piece instead of a single total."
          actions={
            <>
              <Button variant="inverse" block>
                Send the settlement
              </Button>
              <Button variant="outline-inverse" block>
                Print Square tags for the next house
              </Button>
            </>
          }
        >
          <p className="pp-callout-figure">$12,894</p>
          <div className="pp-callout-meter">
            <div className="pp-callout-meter-track" aria-hidden="true">
              <span className="pp-callout-meter-fill" style={{ width: "70%" }} />
            </div>
            <div className="pp-callout-meter-legend">
              <span>Family, 70%</span>
              <span>
                Your fee, 30%: <span className="pp-mono">$5,526</span>
              </span>
            </div>
          </div>
        </CalloutPanel>
      )
    case "muted":
      return (
        <CalloutPanel tone="muted" title={titles.muted}>
          <p style={{ margin: 0 }}>
            Signed the lease Nov 3. Kitchen quotes are due early January. She prefers texts after 4 PM and asked for a Toast demo with tablet ordering.
          </p>
        </CalloutPanel>
      )
    case "highlight":
      return (
        <CalloutPanel
          tone="highlight"
          layout="row"
          title={<span className="pp-mono">{titles.highlight}</span>}
          description="Mixed beverage permit, filed Dec 16"
        />
      )
    default:
      return (
        <CalloutPanel
          tone="outline"
          title={titles.outline}
          actions={
            <Button variant="cta" block>
              Lock Slip 42 for $25
            </Button>
          }
        >
          <div className="pp-callout-dates">
            <div>
              <span>Arrive</span>Tue, Feb 16
            </div>
            <div>
              <span>Depart</span>Fri, Feb 19
            </div>
          </div>
          <ul className="pp-callout-lines">
            <li>
              <span>3 nights at $186</span>
              <span className="pp-mono">$558</span>
            </li>
            <li>
              <span>Slip lock</span>
              <span className="pp-mono">$25</span>
            </li>
            <li data-total="">
              <span>Total</span>
              <span className="pp-mono">$583</span>
            </li>
          </ul>
        </CalloutPanel>
      )
  }
}

export function Demo({ values }: DemoProps) {
  return (
    <div style={{ maxWidth: 420, width: "100%" }}>
      <CalloutExample tone={str(values, "tone", "outline") as CalloutTone} />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ maxWidth: 360, width: "100%" }}>
      <CalloutExample tone="tint" />
    </div>
  )
}
