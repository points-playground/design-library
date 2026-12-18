import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { RateCalendar, type StayRange } from "./rate-calendar"

export const SLIP_42_RATES: Record<string, number> = {
  "2027-02-04": 158,
  "2027-02-05": 164,
  "2027-02-06": 212,
  "2027-02-07": 228,
  "2027-02-11": 168,
  "2027-02-12": 172,
  "2027-02-13": 214,
  "2027-02-14": 236,
  "2027-02-15": 186,
  "2027-02-16": 186,
  "2027-02-17": 192,
  "2027-02-18": 244,
  "2027-02-19": 268,
  "2027-02-20": 264,
  "2027-02-21": 232,
  "2027-02-22": 166,
  "2027-02-23": 160,
  "2027-02-24": 158,
  "2027-02-25": 168,
  "2027-02-26": 210,
  "2027-02-27": 232,
  "2027-02-28": 216,
}

export const SLIP_42_NOTES: Record<string, string> = {
  "2027-02-01": "Dock repair",
  "2027-02-02": "Dock repair",
  "2027-02-03": "Dock repair",
  "2027-02-08": "Ray K., booked",
  "2027-02-09": "Booked",
  "2027-02-10": "Booked",
}

export const SLIP_42_UNAVAILABLE = Object.keys(SLIP_42_NOTES)
export const REGATTA_WEEK = ["2027-02-19", "2027-02-20", "2027-02-21"]
export const SLIP_42_STAY: StayRange = { start: "2027-02-16", end: "2027-02-18" }

export function stayTotal(range: StayRange | null, rates: Record<string, number> = SLIP_42_RATES) {
  if (!range) return { nights: 0, total: 0 }
  const nights = Object.keys(rates).filter((date) => date >= range.start && date <= range.end)
  return { nights: nights.length, total: nights.reduce((sum, date) => sum + rates[date]!, 0) }
}

export const meta: DemoMeta = {
  slug: "rate-calendar",
  name: "Rate calendar",
  category: "Data and product patterns",
  description:
    "A month of nightly rates where a stay is picked as a range. Booked and repair nights stay focusable but can't be picked, and peak weeks carry an amber outline.",
  usedBy: ["park-slip-maps"],
  uiSdk: ["@ui-sdk/react/calendar"],
  behaviors: ["Calendar range mode", "Unavailable date matchers", "Grid focus inside Calendar"],
  keyboard: [
    { keys: "Arrow keys", action: "Move one day or one week" },
    { keys: "Home or End", action: "First or last day of the week" },
    { keys: "Page Up or Page Down", action: "Previous or next month" },
    { keys: "Enter or Space", action: "Pick the first night, then the last" },
    { keys: "Escape", action: "Cancel an unfinished stay" },
  ],
  controls: {
    preselect: { type: "boolean", label: "Start with a stay", default: true },
    peak: { type: "boolean", label: "Regatta week", default: true },
    navigation: { type: "boolean", label: "Month arrows", default: true },
    title: { type: "text", label: "Slip", default: "Slip 42" },
  },
  code: (v) =>
    [
      "<RateCalendar",
      '  month="2027-02"',
      `  title={(month) => month + ", ${str(v, "title", "Slip 42")}"}`,
      "  rates={rates}",
      "  notes={notes}",
      "  unavailable={bookedNights}",
      ...(bool(v, "peak", true) ? ["  peak={regattaWeek}"] : []),
      "  value={stay}",
      "  onValueChange={setStay}",
      "/>",
    ].join("\n"),
}

export function Demo({ values }: DemoProps) {
  const preselect = bool(values, "preselect", true)
  const [stay, setStay] = useState<StayRange | null>(preselect ? SLIP_42_STAY : null)
  const { nights, total } = stayTotal(stay)
  const slip = str(values, "title", "Slip 42")
  return (
    <div className="pp-demo-stack" style={{ width: "100%", maxWidth: 880 }}>
      <RateCalendar
        key={String(preselect)}
        month="2027-02"
        title={(month) => (slip ? `${month}, ${slip}` : month)}
        rates={SLIP_42_RATES}
        notes={SLIP_42_NOTES}
        unavailable={SLIP_42_UNAVAILABLE}
        peak={bool(values, "peak", true) ? REGATTA_WEEK : []}
        showNavigation={bool(values, "navigation", true)}
        defaultValue={preselect ? SLIP_42_STAY : null}
        onValueChange={setStay}
      />
      <output className="pp-rate-calendar-summary" aria-live="polite">
        {stay ? `${nights} nights, $${total.toLocaleString("en-US")}` : "Pick a first and last night"}
      </output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <RateCalendar
      month="2027-02"
      title={(month) => `${month}, Slip 42`}
      rates={SLIP_42_RATES}
      notes={SLIP_42_NOTES}
      unavailable={SLIP_42_UNAVAILABLE}
      peak={REGATTA_WEEK}
      defaultValue={SLIP_42_STAY}
      showNavigation={false}
      className="pp-rate-calendar-compact"
    />
  )
}
