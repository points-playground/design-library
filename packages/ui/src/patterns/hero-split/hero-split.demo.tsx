import { ArrowRight } from "lucide-react"
import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../../components/button/button"
import { Timeline, TimelineItem } from "../timeline/timeline"
import { HeroSplit, type HeroSplitTone } from "./hero-split"

export const meta: DemoMeta = {
  slug: "hero-split",
  name: "Hero split",
  category: "Data and product patterns",
  description:
    "A standalone landing page hero: headline, short subcopy, primary and secondary actions and an honest note on the left, a product preview on the right. White or charcoal ground.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [{ keys: "Tab", action: "Moves through the hero actions" }],
  controls: {
    product: { type: "select", label: "Product", options: ["opening-radar", "iron-sniper"], default: "opening-radar" },
    tone: { type: "select", label: "Ground", options: ["light", "dark"], default: "light" },
  },
  code: (v) =>
    `<HeroSplit\n  tone="${str(v, "tone", "light")}"\n  headline="${COPY[str(v, "product", "opening-radar")].headline}"\n  description="..."\n  actions={<><Button size="lg">Start free</Button><Button size="lg" variant="secondary">See a sample</Button></>}\n  note="Free for 14 days. No card needed."\n  visual={<ProductPreview />}\n/>`,
}

const COPY: Record<string, { headline: string; description: string; primary: string; secondary: string; note: string }> = {
  "opening-radar": {
    headline: "Meet restaurant owners the week they file.",
    description: "Opening Radar reads new liquor and city permit filings every morning and hands you the owner, the address and the opening date.",
    primary: "Start free",
    secondary: "See an Austin sample",
    note: "Austin and Houston today. Free for 14 days, no card needed.",
  },
  "iron-sniper": {
    headline: "Buy the machine before the dealer does.",
    description: "Iron Sniper ranks auction lots near you by the gap to dealer retail and texts you the ones worth a bid.",
    primary: "Set up alerts",
    secondary: "See ranked lots",
    note: "GovDeals, Purple Wave and Proxibid. Cancel any time.",
  },
}

function Preview({ product }: { product: string }) {
  return (
    <div
      style={{
        padding: 20,
        border: "1px solid var(--pp-hairline)",
        borderRadius: "var(--pp-radius-lg)",
        backgroundColor: "var(--pp-surface)",
        color: "var(--pp-ink)",
      }}
    >
      <Timeline aria-label="Sample activity" density="compact">
        {product === "iron-sniper" ? (
          <>
            <TimelineItem time="06:30" dateTime="2026-12-17T06:30" tone="positive" title="2021 Takeuchi TL8, $14,850 under retail" source="SMS" />
            <TimelineItem time="06:00" dateTime="2026-12-17T06:00" tone="info" title="1,284 lots checked" source="GovDeals" />
          </>
        ) : (
          <>
            <TimelineItem time="09:02" dateTime="2026-12-14T09:02" tone="accent" title="Little Ember Pizza, owner matched" source="TABC" />
            <TimelineItem time="08:15" dateTime="2026-12-14T08:15" tone="neutral" title="Smoke and Salt filed a remodel permit" source="Houston" />
          </>
        )}
      </Timeline>
    </div>
  )
}

export function Demo({ values }: DemoProps) {
  const product = str(values, "product", "opening-radar")
  const copy = COPY[product] ?? COPY["opening-radar"]
  return (
    <div style={{ width: "100%", borderRadius: "var(--pp-radius-lg)", overflow: "hidden", border: "1px solid var(--pp-hairline)" }}>
      <HeroSplit
        tone={str(values, "tone", "light") as HeroSplitTone}
        headingLevel={2}
        headline={copy.headline}
        description={copy.description}
        actions={
          <>
            <Button size="lg">
              {copy.primary}
              <ArrowRight aria-hidden="true" strokeWidth={1.75} />
            </Button>
            <Button size="lg" variant="secondary">
              {copy.secondary}
            </Button>
          </>
        }
        note={copy.note}
        visual={<Preview product={product} />}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 280, borderRadius: "var(--pp-radius)", overflow: "hidden" }}>
      <HeroSplit tone="dark" headingLevel={2} headline="Buy before the dealer does." actions={<Button size="sm">Set up alerts</Button>} />
    </div>
  )
}
