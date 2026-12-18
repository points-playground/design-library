import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { SpreadMetric } from "../spread-metric/spread-metric"
import { SmsAlertCard, type SmsAlertRow } from "./sms-alert-card"

export const meta: DemoMeta = {
  slug: "sms-alert-card",
  name: "SMS alert card",
  category: "Data and product patterns",
  description: "The text a customer gets at 7 AM, rendered as the product's proof: who sent it, when, and the rows or numbers that made it worth sending.",
  usedBy: ["opening-radar", "iron-sniper"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    layout: { type: "select", label: "Layout", options: ["list", "deal"], default: "list" },
    edge: { type: "boolean", label: "Accent edge", default: false },
    highlight: { type: "boolean", label: "Highlight first row", default: true },
  },
  code: (v) =>
    str(v, "layout", "list") === "deal"
      ? `<SmsAlertCard\n  sender="Text from Iron Sniper"\n  time="6:41 AM"\n  edge\n  message="2019 Cat 259D compact track loader, 1,850 hours."\n  metrics={[{ label: "All-in with fee", value: "$29,150" }, { label: "Dealer retail", value: "$44,000" }]}\n  spread={<SpreadMetric value={14850} />}\n/>`
      : `<SmsAlertCard\n  sender="Your 7 AM text, Wednesday"\n  time="7:02 AM PT"\n  rows={filings}\n/>`,
}

function Chip({ tone, children }: { tone: "highlight" | "positive"; children: string }) {
  return (
    <span className="pp-sms-alert-chip" data-tone={tone}>
      {children}
    </span>
  )
}

export const FILING_ROWS: SmsAlertRow[] = [
  {
    id: "casa-brava",
    title: "Casa Brava",
    subtitle: "Maria Delgado, East 6th",
    value: "(512) 555-0143",
    badge: <Chip tone="highlight">Filed today</Chip>,
    highlighted: true,
  },
  {
    id: "little-ember",
    title: "Little Ember Pizza",
    subtitle: "Jordan Pike, South Lamar",
    value: "(512) 555-0198",
    badge: <Chip tone="highlight">Filed today</Chip>,
  },
  {
    id: "hanami",
    title: "Hanami Handroll",
    subtitle: "Kenji Okafor, Mueller",
    value: "(737) 555-0122",
    badge: <Chip tone="positive">Owner matched</Chip>,
  },
]

export function DealAlert({ edge = true }: { edge?: boolean }) {
  return (
    <SmsAlertCard
      sender="Text from Iron Sniper"
      time="6:41 AM"
      edge={edge}
      message="2019 Cat 259D compact track loader, 1,850 hours. GovDeals, 62 miles out, closes Thursday at 2 PM."
      metrics={[
        { label: "All-in with fee", value: "$29,150" },
        { label: "Dealer retail", value: "$44,000" },
      ]}
      spread={<SpreadMetric value={14850} label="Spread over dealer retail" />}
    />
  )
}

export function Demo({ values }: DemoProps) {
  const highlight = bool(values, "highlight", true)
  return (
    <div style={{ width: "100%", maxWidth: 480 }}>
      {str(values, "layout", "list") === "deal" ? (
        <DealAlert edge={bool(values, "edge")} />
      ) : (
        <SmsAlertCard
          sender="Your 7 AM text, Wednesday"
          time="7:02 AM PT"
          edge={bool(values, "edge")}
          rows={FILING_ROWS.map((row, index) => ({ ...row, highlighted: highlight && index === 0 }))}
        />
      )}
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <DealAlert />
    </div>
  )
}
