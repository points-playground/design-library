import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import type { RateNight, StayRange } from "../../primitives/price-rate-grid"
import { PriceRateGrid } from "./price-rate-grid"

const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const rates: Record<number, [number, RateNight["status"]]> = {
  7: [228, "open"],
  8: [0, "booked"],
  9: [0, "booked"],
  10: [0, "booked"],
  11: [168, "open"],
  12: [172, "open"],
  13: [214, "open"],
  14: [236, "open"],
  15: [186, "open"],
  16: [186, "open"],
  17: [192, "open"],
  18: [244, "open"],
  19: [268, "peak"],
  20: [264, "peak"],
  21: [232, "peak"],
  22: [166, "open"],
}

export const slip42Nights: RateNight[] = Object.entries(rates).map(([day, [price, status]]) => ({
  date: `2027-02-${day.padStart(2, "0")}`,
  weekday: week[(Number(day) - 7 + 7) % 7]!,
  day: Number(day),
  price,
  status,
}))

const repairNights: RateNight[] = [1, 2, 3, 4, 5, 6].map((day) => ({
  date: `2027-02-0${day}`,
  weekday: week[day % 7]!,
  day,
  price: [0, 0, 0, 158, 164, 212][day - 1]!,
  status: day <= 3 ? "repair" : "open",
}))

export const meta: DemoMeta = {
  slug: "price-rate-grid",
  name: "Price rate grid",
  category: "Data and product patterns",
  description:
    "A strip of priced nights where a boater picks one contiguous stay. Booked and repair nights stay reachable but can't be held, peak nights carry an amber outline, and the total updates as the range grows.",
  usedBy: ["park-slip-maps"],
  uiSdk: ["@ui-sdk/core", "@ui-sdk/react/primitive"],
  behaviors: ["definePrimitive", "createRovingFocus", "createSelection", "createChange"],
  keyboard: [
    { keys: "Tab", action: "Enters the nights on the last focused night" },
    { keys: "Left and Right", action: "Moves between nights, unavailable ones included" },
    { keys: "Home and End", action: "Jumps to the first or last night" },
    { keys: "Enter or Space", action: "Starts a new stay on the focused night" },
    { keys: "Shift with Left or Right", action: "Grows or shrinks the stay from where it started" },
  ],
  controls: {
    range: { type: "select", label: "Nights", options: ["Feb 7 to 22", "Feb 1 to 6"], default: "Feb 7 to 22" },
    summary: { type: "boolean", label: "Live total", default: true },
  },
  code: () =>
    `<PriceRateGrid\n  aria-label="Slip 42 nights"\n  nights={nights}\n  value={stay}\n  onValueChange={setStay}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [stay, setStay] = useState<StayRange | null>({ start: "2027-02-16", end: "2027-02-18" })
  const early = str(values, "range") === "Feb 1 to 6"
  return (
    <PriceRateGrid
      aria-label="Slip 42 nights"
      nights={early ? repairNights : slip42Nights}
      value={stay}
      onValueChange={setStay}
      showSummary={bool(values, "summary", true)}
    />
  )
}

export function MatrixPreview() {
  return (
    <PriceRateGrid
      aria-label="Preview nights"
      className="pp-price-rate-grid-compact"
      nights={slip42Nights.slice(8, 11)}
      defaultValue={{ start: "2027-02-16", end: "2027-02-17" }}
      showSummary={false}
    />
  )
}
