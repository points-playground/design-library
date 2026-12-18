import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Timeline, TimelineItem, type TimelineDensity, type TimelineTone } from "./timeline"

export const meta: DemoMeta = {
  slug: "timeline",
  name: "Timeline",
  category: "Data and product patterns",
  description:
    "A vertical activity feed with tabular monospace timestamps, tone dots, a source tag, body text and metadata. Carries CRM notes, alert history and scrape logs.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/timeline"],
  keyboard: [
    { keys: "Tab", action: "Enters the timeline on one event" },
    { keys: "Up and Down", action: "Move between events" },
    { keys: "Home and End", action: "Jump to the first or last event" },
  ],
  controls: {
    set: { type: "select", label: "Feed", options: ["crm-notes", "alert-log"], default: "crm-notes" },
    density: { type: "select", label: "Density", options: ["comfortable", "compact"], default: "comfortable" },
  },
  code: (v) =>
    `<Timeline aria-label="Notes for Little Ember Pizza" density="${str(v, "density", "comfortable")}">\n  <TimelineItem\n    time="Dec 16, 2:14 PM"\n    dateTime="2026-12-16T14:14"\n    tone="positive"\n    title="Call booked with Jordan"\n    source="Phone"\n  >\n    Wants POS quotes before the Jan 20 opening.\n  </TimelineItem>\n</Timeline>`,
}

interface Event {
  id: string
  time: string
  dateTime: string
  tone: TimelineTone
  title: string
  source: string
  body?: string
  meta?: string
}

const SETS: Record<string, { label: string; events: Event[] }> = {
  "crm-notes": {
    label: "Notes for Little Ember Pizza",
    events: [
      { id: "n4", time: "Dec 16 14:14", dateTime: "2026-12-16T14:14", tone: "positive", title: "Call booked with Jordan Pike", source: "Phone", body: "Wants POS and payroll quotes before the Jan 20 opening. Prefers texts after 3 PM.", meta: "Dana Ruiz" },
      { id: "n3", time: "Dec 14 09:02", dateTime: "2026-12-14T09:02", tone: "accent", title: "Owner matched", source: "TABC", body: "Jordan Pike is listed as managing member on MB-1184207.", meta: "Auto match" },
      { id: "n2", time: "Dec 12 17:40", dateTime: "2026-12-12T17:40", tone: "info", title: "City permit filed", source: "Austin DSD", body: "Remodel permit 2026-148812 PR at 1600 S Lamar Blvd." },
      { id: "n1", time: "Dec 12 08:15", dateTime: "2026-12-12T08:15", tone: "neutral", title: "Filing found", source: "TABC", meta: "Mixed beverage, pending" },
    ],
  },
  "alert-log": {
    label: "Alert log for Columbus watchlist",
    events: [
      { id: "a4", time: "Dec 17 06:30", dateTime: "2026-12-17T06:30", tone: "positive", title: "Texted: 2021 Takeuchi TL8 at $41,200", source: "SMS", body: "Spread to dealer retail is $14,850. Closes Dec 18 at 2 PM.", meta: "GovDeals lot 18822" },
      { id: "a3", time: "Dec 17 06:00", dateTime: "2026-12-17T06:00", tone: "info", title: "Scrape finished", source: "GovDeals", meta: "1,284 lots, 37 under retail, 41s" },
      { id: "a2", time: "Dec 16 18:00", dateTime: "2026-12-16T18:00", tone: "warning", title: "Scrape slow", source: "Purple Wave", body: "Took 3m 12s. Retried once and finished." },
      { id: "a1", time: "Dec 16 12:00", dateTime: "2026-12-16T12:00", tone: "danger", title: "Scrape failed", source: "Proxibid", body: "Login page changed. Paused until fixed.", meta: "HTTP 403" },
    ],
  },
}

export function Demo({ values }: DemoProps) {
  const set = SETS[str(values, "set", "crm-notes")] ?? SETS["crm-notes"]
  return (
    <div style={{ width: "100%", maxWidth: 640 }}>
      <Timeline aria-label={set.label} density={str(values, "density", "comfortable") as TimelineDensity}>
        {set.events.map((event) => (
          <TimelineItem
            key={event.id}
            value={event.id}
            time={event.time}
            dateTime={event.dateTime}
            tone={event.tone}
            title={event.title}
            source={event.source}
            meta={event.meta}
          >
            {event.body}
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <Timeline aria-label="Preview log" density="compact">
        {SETS["alert-log"].events.slice(0, 2).map((event) => (
          <TimelineItem key={event.id} time={event.time.slice(7)} dateTime={event.dateTime} tone={event.tone} title={event.source} />
        ))}
      </Timeline>
    </div>
  )
}
