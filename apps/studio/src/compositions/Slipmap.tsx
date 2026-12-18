import {
  Avatar,
  Badge,
  Button,
  CalloutPanel,
  PriceRateGrid,
  RateCalendar,
  SegmentedControl,
  Separator,
  Switch,
  TopNav,
  toast,
  type RateNight,
  type StayRange,
} from "@pp/ui"
import { useMemo, useState } from "react"

const RATES: Record<string, number> = {
  "2027-02-04": 158, "2027-02-05": 164, "2027-02-06": 212, "2027-02-07": 228, "2027-02-11": 168,
  "2027-02-12": 172, "2027-02-13": 214, "2027-02-14": 236, "2027-02-15": 186, "2027-02-16": 186,
  "2027-02-17": 192, "2027-02-18": 244, "2027-02-19": 268, "2027-02-20": 264, "2027-02-21": 232,
  "2027-02-22": 166, "2027-02-23": 160, "2027-02-24": 158, "2027-02-25": 168, "2027-02-26": 210,
  "2027-02-27": 232, "2027-02-28": 216,
}

const NOTES: Record<string, string> = {
  "2027-02-01": "Dock repair",
  "2027-02-02": "Dock repair",
  "2027-02-03": "Dock repair",
  "2027-02-08": "Ray K., booked",
  "2027-02-09": "Booked",
  "2027-02-10": "Booked",
}

const PEAK = ["2027-02-19", "2027-02-20", "2027-02-21"]
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const SLIP_LOCK = 25

const NIGHTS: readonly RateNight[] = Array.from({ length: 28 }, (_, index) => {
  const day = index + 1
  const date = `2027-02-${String(day).padStart(2, "0")}`
  const note = NOTES[date]
  return {
    date,
    day,
    weekday: WEEKDAYS[(day + 0) % 7]!,
    price: RATES[date] ?? 0,
    status: note?.startsWith("Dock") ? "repair" : note ? "booked" : PEAK.includes(date) ? "peak" : "open",
  }
})

function nightsIn(range: StayRange | null) {
  if (!range) return []
  return NIGHTS.filter((night) => night.date >= range.start && night.date <= range.end)
}

const dateLabel = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })

const SPECS = [
  ["Length", "60 ft"],
  ["Shore power", "30, 50 and 100 A"],
  ["Beam", "20 ft"],
  ["Water and pump-out", "At the slip"],
  ["Draft at low water", "8 ft"],
  ["Gate", "Locked after 9 PM"],
]

export function Slipmap() {
  const [stay, setStay] = useState<StayRange | null>({ start: "2027-02-16", end: "2027-02-18" })
  const [view, setView] = useState("month")
  const [smart, setSmart] = useState(true)

  const nights = nightsIn(stay)
  const subtotal = nights.reduce((sum, night) => sum + night.price, 0)
  const nightly = nights.length ? Math.round(subtotal / nights.length) : 0
  const departs = useMemo(() => {
    if (!stay) return null
    const next = new Date(`${stay.end}T12:00:00`)
    next.setDate(next.getDate() + 1)
    return next.toISOString().slice(0, 10)
  }, [stay])

  return (
    <div className="bg-white">
      <TopNav
        layout="search-pill"
        brand="Slipmap"
        links={[]}
        search={{
          label: "Search slips",
          segments: [
            { label: "Marina", value: "Pilot House, Key Largo" },
            { label: "Dates", value: stay ? `${dateLabel(stay.start).split(", ")[1]} to ${departs ? dateLabel(departs).split(" ").at(-1) : ""}` : "Any dates" },
            { label: "Boat", value: "42 ft Grady-White" },
          ],
          onSearch: () => toast("Searching Pilot House Marina", { description: "46 of 55 slips open tonight" }),
        }}
        actions={
          <span className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              List your marina
            </Button>
            <Avatar name="Rachel Kim" tone="ink" size="sm" />
          </span>
        }
      />

      <section className="flex flex-col items-center gap-3 px-5 pt-8 pb-6 text-center @2xl:px-8 @4xl:px-12 @4xl:pt-12 @4xl:pb-8">
        <h2 className="pp-display text-[34px] leading-[1.06] text-balance @2xl:text-[44px] @5xl:text-[52px] @5xl:leading-[1.04]">Choose your slip from the air.</h2>
        <p className="max-w-2xl text-[16px] leading-[1.6] text-(--pp-ink-2) @2xl:text-[16.5px]">
          Pilot House Marina traced all 55 slips from this morning's aerial. Tap one to see its length, power and nightly
          rate, then hold it for $25.
        </p>
      </section>

      <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-2 px-5 @2xl:gap-3 @2xl:px-8 @4xl:px-12">
        <img
          src="/photos/slipmap-aerial.jpg"
          alt="Aerial view of Pilot House Marina with Slip 42 on the center pier marked"
          className="h-[220px] w-full rounded-l-(--pp-radius-lg) object-cover @2xl:h-[320px] @5xl:h-[400px]"
        />
        <div className="grid grid-rows-2 gap-3">
          <img src="/photos/slipmap-dock.jpg" alt="Boats along the marina's wooden pier at dusk" className="h-full w-full rounded-tr-(--pp-radius-lg) object-cover" />
          <img src="/photos/slipmap-cleat.jpg" alt="A coiled dock line beside a steel cleat" className="h-full w-full rounded-br-(--pp-radius-lg) object-cover" />
        </div>
      </div>

      <section aria-labelledby="slip-42" className="grid grid-cols-1 gap-10 px-5 pt-10 pb-10 @2xl:px-8 @4xl:px-12 @4xl:pt-12 @5xl:grid-cols-[minmax(0,1fr)_380px] @5xl:gap-14">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 id="slip-42" className="pp-display text-[28px] leading-tight @2xl:text-[34px]">
                Slip 42, center pier east
              </h3>
              <Badge tone="highlight" shape="pill">
                Peak season rate
              </Badge>
            </div>
            <p className="max-w-2xl text-[16px] leading-[1.6] text-(--pp-ink-2)">
              Your 42 ft Grady-White fits with 18 ft to spare. It's two slips from the fuel dock and sheltered by the east
              breakwater, so the morning chop stays outside.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-x-12 text-[14.5px] @xl:grid-cols-2">
            {SPECS.map(([term, value]) => (
              <div key={term} className="flex justify-between border-b border-(--pp-hairline) py-3">
                <dt className="text-(--pp-ink-2)">{term}</dt>
                <dd className="pp-mono text-(--pp-ink)">{value}</dd>
              </div>
            ))}
          </dl>
          <CalloutPanel
            tone="tint"
            layout="row"
            headingLevel={4}
            title="Carla Reyes runs the dock office"
            description="Dockmaster since 2014. She usually answers within ten minutes, VHF channel 16 or text."
            media={<Avatar name="Carla Reyes" tone="accent" />}
            actions={
              <Button variant="secondary" size="sm" onClick={() => toast.success("Message sent to Carla", { description: "Usually answers within ten minutes" })}>
                Message Carla
              </Button>
            }
          />
        </div>

        <CalloutPanel tone="outline" headingLevel={4} title={stay ? `$${nightly} a night, ${nights.length} ${nights.length === 1 ? "night" : "nights"}` : "Pick your nights"}>
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 overflow-hidden rounded-(--pp-radius) border border-(--pp-hairline) text-[14px]">
              <div className="flex flex-col gap-0.5 px-3.5 py-2.5">
                <dt className="text-[12px] font-semibold text-(--pp-accent-ink)">Arrive</dt>
                <dd>{stay ? dateLabel(stay.start) : "Choose a night"}</dd>
              </div>
              <div className="flex flex-col gap-0.5 border-l border-(--pp-hairline) px-3.5 py-2.5">
                <dt className="text-[12px] font-semibold text-(--pp-accent-ink)">Depart</dt>
                <dd>{departs ? dateLabel(departs) : "Choose a night"}</dd>
              </div>
            </dl>
            <Button
              variant="cta"
              size="lg"
              block
              disabled={!stay}
              focusableWhenDisabled
              data-agent-confirm="Charges a $25 slip lock to the card on file"
              onClick={() => toast.success("Slip 42 is locked", { description: "Free to cancel until Feb 9" })}
            >
              Lock Slip 42 for ${SLIP_LOCK}
            </Button>
            <p className="text-center text-[13px] text-(--pp-ink-3)">Free to cancel until Feb 9</p>
            <Separator />
            <dl className="flex flex-col gap-2 text-[14px]">
              <div className="flex justify-between">
                <dt className="text-(--pp-ink-2)">
                  {nights.length} {nights.length === 1 ? "night" : "nights"} at ${nightly}
                </dt>
                <dd className="pp-mono">${subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-(--pp-ink-2)">Slip lock</dt>
                <dd className="pp-mono">${SLIP_LOCK}</dd>
              </div>
              <div className="flex justify-between border-t border-(--pp-hairline) pt-2 font-semibold">
                <dt>Total</dt>
                <dd className="pp-mono">${subtotal + SLIP_LOCK}</dd>
              </div>
            </dl>
          </div>
        </CalloutPanel>
      </section>

      <section aria-labelledby="rates" className="grid grid-cols-1 gap-8 px-5 pt-6 pb-14 @2xl:px-8 @4xl:px-12 @5xl:grid-cols-[320px_minmax(0,1fr)] @5xl:gap-12">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h3 id="rates" className="pp-display text-[28px] leading-[1.1] text-balance @2xl:text-[32px] @2xl:leading-[1.08]">
              Carla sets every night's rate here.
            </h3>
            <p className="text-[15px] leading-[1.6] text-(--pp-ink-2)">
              Held nights, repairs and the regatta all live on one calendar per slip. Boaters see the rate she sets the
              moment she sets it.
            </p>
          </div>
          <CalloutPanel tone="outline" headingLevel={4} title="Pricing rules">
            <div className="flex flex-col">
              <Switch label="Smart pricing" description="Follows regattas and weather" checked={smart} onCheckedChange={setSmart} />
              <dl className="mt-3 flex flex-col text-[14px]">
                <div className="flex justify-between border-t border-(--pp-hairline-soft) py-3">
                  <dt className="text-(--pp-ink-2)">Nightly range</dt>
                  <dd className="pp-mono">$148 to $268</dd>
                </div>
                <div className="flex justify-between border-t border-(--pp-hairline-soft) py-3">
                  <dt className="text-(--pp-ink-2)">Weekly discount</dt>
                  <dd className="pp-mono">10%</dd>
                </div>
                <div className="flex items-center justify-between border-t border-(--pp-hairline-soft) pt-3">
                  <dt className="text-(--pp-ink-2)">Regatta week, Feb 19 to 21</dt>
                  <dd>
                    <Badge tone="highlight" shape="pill" mono>
                      {smart ? "+40%" : "Off"}
                    </Badge>
                  </dd>
                </div>
              </dl>
            </div>
          </CalloutPanel>
        </div>
        <div className="min-w-0">
          {view === "month" ? (
            <RateCalendar
              month="2027-02"
              title="February 2027, Slip 42"
              rates={RATES}
              notes={NOTES}
              unavailable={Object.keys(NOTES)}
              peak={PEAK}
              peakLabel="Regatta"
              value={stay}
              onValueChange={setStay}
              headerActions={
                <SegmentedControl
                  aria-label="Calendar view"
                  size="sm"
                  items={[
                    { value: "month", label: "Month" },
                    { value: "season", label: "Season" },
                  ]}
                  value={view}
                  onValueChange={setView}
                />
              }
            />
          ) : (
            <div className="flex flex-col gap-4 rounded-(--pp-radius-lg) border border-(--pp-hairline) p-4 @2xl:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-[18px] font-semibold">February nights, Slip 42</h4>
                <SegmentedControl
                  aria-label="Calendar view"
                  size="sm"
                  items={[
                    { value: "month", label: "Month" },
                    { value: "season", label: "Season" },
                  ]}
                  value={view}
                  onValueChange={setView}
                />
              </div>
              <PriceRateGrid aria-label="February nights for Slip 42" nights={NIGHTS} value={stay} onValueChange={setStay} />
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
