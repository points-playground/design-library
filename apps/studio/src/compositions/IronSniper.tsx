import {
  Badge,
  Button,
  CalloutPanel,
  EmptyState,
  FilterBar,
  SegmentedControl,
  SelectableTable,
  SmsAlertCard,
  SpreadMetric,
  Switch,
  TopNav,
  toast,
  type TableColumn,
} from "@pp/ui"
import { Truck } from "lucide-react"
import { useMemo, useState } from "react"

interface Machine {
  id: string
  rank: string
  name: string
  detail: string
  kind: "Track loader" | "Bucket truck" | "Mini excavator" | "Skid steer"
  hours: number | null
  auction: "GovDeals" | "Municibid" | "PublicSurplus"
  miles: number
  price: number
  retail: number
  closesIn: number
  closes: string
}

const MACHINES: readonly Machine[] = [
  { id: "cat-259d", rank: "01", name: "2019 Cat 259D", detail: "Compact track loader, 1,850 hrs", kind: "Track loader", hours: 1850, auction: "GovDeals", miles: 62, price: 29150, retail: 44000, closesIn: 30, closes: "Thursday at 2 PM" },
  { id: "ford-f550", rank: "02", name: "2018 Ford F-550", detail: "Bucket truck, 41k miles", kind: "Bucket truck", hours: null, auction: "Municibid", miles: 118, price: 31000, retail: 42200, closesIn: 70, closes: "Saturday at 11 AM" },
  { id: "bobcat-e35", rank: "03", name: "2020 Bobcat E35", detail: "Mini excavator, 1,120 hrs", kind: "Mini excavator", hours: 1120, auction: "PublicSurplus", miles: 74, price: 33880, retail: 43480, closesIn: 44, closes: "Friday at 4 PM" },
  { id: "cat-262d", rank: "04", name: "2017 Cat 262D", detail: "Skid steer, 2,940 hrs", kind: "Skid steer", hours: 2940, auction: "GovDeals", miles: 143, price: 27500, retail: 34600, closesIn: 20, closes: "Thursday at noon" },
  { id: "kubota-svl75", rank: "05", name: "2016 Kubota SVL75-2", detail: "Track loader, 3,210 hrs", kind: "Track loader", hours: 3210, auction: "Municibid", miles: 96, price: 24750, retail: 30150, closesIn: 40, closes: "Friday at 9 AM" },
  { id: "takeuchi-tl8", rank: "06", name: "2021 Takeuchi TL8", detail: "Track loader, 880 hrs", kind: "Track loader", hours: 880, auction: "PublicSurplus", miles: 51, price: 41200, retail: 46100, closesIn: 96, closes: "Sunday at 6 PM" },
]

const FACETS = [
  { value: "track-loaders", label: "Track loaders" },
  { value: "under-3500", label: "Under 3,500 hrs" },
  { value: "closing-48", label: "Closing in 48 hours" },
]

const usd = (value: number) => `$${value.toLocaleString("en-US")}`

const COLUMNS: readonly TableColumn<Machine>[] = [
  { id: "rank", header: "Rank", width: "64px", hideBelow: 460, cell: (row) => <span className="pp-mono text-[13px] text-(--pp-ink-3)">{row.rank}</span> },
  {
    id: "machine",
    header: "Machine",
    cell: (row) => (
      <span className="flex flex-col gap-1">
        <span className="text-[15px] font-semibold text-(--pp-ink)">{row.name}</span>
        <span className="text-[13px] text-(--pp-ink-2)">{row.detail}</span>
        <span className="flex items-center gap-2">
          <Badge tone="tag" size="sm">
            {row.auction}
          </Badge>
          <span className="pp-mono text-[12px] text-(--pp-ink-3)">{row.miles} mi</span>
        </span>
      </span>
    ),
  },
  {
    id: "price",
    header: "All-in",
    align: "end",
    width: "150px",
    cell: (row) => (
      <span className="flex flex-col items-end gap-1.5">
        <span className="pp-mono text-[15px] text-(--pp-ink)">{usd(row.price)}</span>
        <SpreadMetric value={row.retail - row.price} label="Spread under dealer retail" />
      </span>
    ),
  },
]

export function IronSniper() {
  const [filters, setFilters] = useState<string[]>(["track-loaders"])
  const [selected, setSelected] = useState<string | null>("cat-259d")
  const [sort, setSort] = useState("spread")
  const [alerts, setAlerts] = useState(true)
  const [metro, setMetro] = useState("columbus")

  const rows = useMemo(() => {
    const filtered = MACHINES.filter(
      (row) =>
        (!filters.includes("track-loaders") || row.kind === "Track loader") &&
        (!filters.includes("under-3500") || (row.hours !== null && row.hours < 3500)) &&
        (!filters.includes("closing-48") || row.closesIn <= 48),
    )
    const sorters: Record<string, (a: Machine, b: Machine) => number> = {
      spread: (a, b) => b.retail - b.price - (a.retail - a.price),
      distance: (a, b) => a.miles - b.miles,
      closing: (a, b) => a.closesIn - b.closesIn,
    }
    return [...filtered].sort(sorters[sort])
  }, [filters, sort])

  const active = rows.find((row) => row.id === selected) ?? rows[0]

  return (
    <div className="bg-white">
      <TopNav
        layout="dark-pill"
        brand="Iron Sniper"
        links={[
          { value: "deals", label: "Deals" },
          { value: "watchlists", label: "Watchlists" },
          { value: "dealers", label: "Dealers" },
          { value: "pricing", label: "Pricing" },
        ]}
        defaultValue="deals"
        actions={
          <Button variant="outline-inverse" size="sm">
            Sign in
          </Button>
        }
      />
      <section aria-labelledby="iron-hero" className="bg-(--pp-band-bg) px-5 pt-8 pb-12 text-(--pp-band-fg) @2xl:px-8 @4xl:px-12 @4xl:pt-14 @4xl:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 @4xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] @4xl:gap-12">
          <div className="relative">
            <img
              src="/photos/iron-sniper-loader.jpg"
              alt="A yellow compact track loader and excavator on a gravel lot"
              className="aspect-[16/11] w-full rounded-(--pp-radius-lg) object-cover"
            />
            <span className="absolute top-4 left-4">
              <Badge tone="neutral" mono>
                Lot 4471, Columbus OH, listed Dec 15
              </Badge>
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <h2 id="iron-hero" className="pp-display text-[36px] leading-[1.04] text-balance text-(--pp-band-fg) @2xl:text-[46px] @5xl:text-[56px] @5xl:leading-[1.02]">
              Underpriced iron, texted to you first.
            </h2>
            <p className="text-[16px] leading-[1.6] text-(--pp-band-muted) @2xl:text-[16.5px]">
              Iron Sniper watches GovDeals, Municibid, PublicSurplus and twelve more. It adds the buyer fee, checks dealer
              retail and texts two dealers per metro when a machine lands 20% under.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button
                size="lg"
                variant="cta"
                onClick={() => toast.success("Watchlist saved", { description: "Track loaders within 250 miles of Columbus" })}
              >
                Set my watchlist
              </Button>
              <span className="text-[14px] text-(--pp-band-muted)">Two dealers per metro, first come</span>
            </div>
            <SmsAlertCard
              edge
              sender="Text from Iron Sniper"
              time="6:41 AM"
              message="2019 Cat 259D compact track loader, 1,850 hours. GovDeals, 62 miles out, closes Thursday at 2 PM."
              metrics={[
                { label: "All-in with fee", value: "$29,150" },
                { label: "Dealer retail", value: "$44,000" },
              ]}
              spread={<SpreadMetric value={14850} label="Spread under dealer retail" />}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="deal-desk" className="flex flex-col gap-6 px-5 pt-10 pb-14 @2xl:px-8 @4xl:px-12 @4xl:pt-12">
        <div className="flex flex-col items-start justify-between gap-5 @5xl:flex-row @5xl:items-end @5xl:gap-8">
          <div className="flex flex-col gap-3">
            <h2 id="deal-desk" className="pp-display max-w-2xl text-[28px] leading-[1.1] text-balance @2xl:text-[34px] @5xl:text-[40px] @5xl:leading-[1.05]">
              Thirty-eight machines under retail within a day's haul of Columbus.
            </h2>
            <SegmentedControl
              className="self-start"
              aria-label="Metro"
              size="sm"
              items={[
                { value: "columbus", label: "Columbus" },
                { value: "cincinnati", label: "Cincinnati" },
                { value: "cleveland", label: "Cleveland" },
              ]}
              value={metro}
              onValueChange={setMetro}
            />
          </div>
          <FilterBar aria-label="Filter machines" tone="ink" facets={FACETS} value={filters} onValueChange={setFilters} />
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-(--pp-radius-lg) border border-(--pp-hairline) @5xl:grid-cols-[minmax(0,1fr)_400px]">
          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-(--pp-hairline) bg-(--pp-muted) px-4 py-3 @2xl:px-5">
              <h3 className="text-[16px] font-semibold text-(--pp-ink)">Ranked by {sort === "spread" ? "spread" : sort === "distance" ? "distance" : "closing time"}</h3>
              <div className="flex items-center gap-3">
                <span className="text-[13px] text-(--pp-ink-2)">{rows.length} units</span>
                <SegmentedControl
                  aria-label="Sort machines"
                  size="sm"
                  items={[
                    { value: "spread", label: "Spread" },
                    { value: "distance", label: "Distance" },
                    { value: "closing", label: "Closing" },
                  ]}
                  value={sort}
                  onValueChange={setSort}
                />
              </div>
            </div>
            {rows.length > 0 ? (
              <SelectableTable
                aria-label="Machines ranked by spread"
                variant="card"
                rows={rows}
                columns={COLUMNS}
                getRowId={(row) => row.id}
                getRowLabel={(row) => row.name}
                value={active?.id ?? null}
                onValueChange={(value) => value && setSelected(value)}
              />
            ) : (
              <div className="p-5 @2xl:p-8">
                <EmptyState
                  icon={Truck}
                  title="No machines match all three filters"
                  description="Closing in 48 hours narrows it the most. Turn it off to see the rest of the list."
                  action={
                    <Button variant="secondary" size="sm" onClick={() => setFilters(filters.filter((value) => value !== "closing-48"))}>
                      Show later auctions
                    </Button>
                  }
                />
              </div>
            )}
          </div>
          <aside aria-label="Selected machine" className="flex flex-col gap-5 border-t border-(--pp-hairline) p-5 @2xl:p-6 @5xl:border-t-0 @5xl:border-l">
            {active && (
              <>
                <div className="flex flex-col gap-1.5">
                  <span className="flex items-center gap-2">
                    <Badge tone="tag" size="sm">
                      {active.auction}
                    </Badge>
                    <span className="pp-mono text-[12px] text-(--pp-ink-3)">{active.miles} mi from your yard</span>
                  </span>
                  <h3 className="pp-display text-[26px] leading-tight">{active.name}</h3>
                  <p className="text-[14px] text-(--pp-ink-2)">
                    {active.detail}. Closes {active.closes}.
                  </p>
                </div>
                <CalloutPanel tone="outline" headingLevel={4} title="Spread with the buyer fee">
                  <dl className="flex flex-col gap-2 text-[14px]">
                    <div className="flex justify-between">
                      <dt className="text-(--pp-ink-2)">All-in with fee</dt>
                      <dd className="pp-mono text-(--pp-ink)">{usd(active.price)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-(--pp-ink-2)">Dealer retail</dt>
                      <dd className="pp-mono text-(--pp-ink-2)">{usd(active.retail)}</dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-(--pp-hairline-soft) pt-2">
                      <dt className="font-semibold text-(--pp-ink)">Spread</dt>
                      <dd>
                        <SpreadMetric value={active.retail - active.price} label="Spread under dealer retail" />
                      </dd>
                    </div>
                  </dl>
                </CalloutPanel>
                <Switch
                  label="Text me under $30,000"
                  description={`${active.kind}s within 250 miles, 2015 or newer`}
                  checked={alerts}
                  onCheckedChange={setAlerts}
                />
                <Button
                  variant="cta"
                  block
                  onClick={() => toast.success(`Bid alert set for ${active.name}`, { description: `We text you 2 hours before ${active.closes}` })}
                >
                  Watch this auction
                </Button>
              </>
            )}
          </aside>
        </div>
      </section>
    </div>
  )
}
