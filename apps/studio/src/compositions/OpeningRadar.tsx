import {
  Badge,
  Button,
  CalloutPanel,
  Drawer,
  EmptyState,
  FilterBar,
  HighlightBand,
  SelectableTable,
  SmsAlertCard,
  TopNav,
  toast,
  type TableColumn,
} from "@pp/ui"
import { SearchX } from "lucide-react"
import { useMemo, useState } from "react"

type Status = "Filed today" | "Owner matched" | "Searching for owner"

interface Filing {
  id: string
  restaurant: string
  owner: string
  entity: string
  neighborhood: string
  metro: "Austin" | "Houston"
  status: Status
  filed: string
  phone: string
  concept: string
  address: string
  opening: string
  permit: string
  permitNote: string
  sources: number
  note?: { by: string; text: string }
}

const FILINGS: readonly Filing[] = [
  {
    id: "casa-brava",
    restaurant: "Casa Brava",
    owner: "Maria Delgado",
    entity: "Oak Street Hospitality LLC",
    neighborhood: "East 6th",
    metro: "Austin",
    status: "Filed today",
    filed: "Dec 16",
    phone: "(512) 555-0143",
    concept: "Modern Mexican, 96 seats",
    address: "1204 E 6th St, Austin",
    opening: "February 2027",
    permit: "TABC MB-1184207",
    permitNote: "Mixed beverage permit, filed Dec 16",
    sources: 3,
    note: {
      by: "Dana's note, Dec 14",
      text: "Signed the lease Nov 3. Kitchen quotes are due early January. She prefers texts after 4 PM and asked for a Toast demo with tablet ordering.",
    },
  },
  {
    id: "little-ember",
    restaurant: "Little Ember Pizza",
    owner: "Jordan Pike",
    entity: "Pike and Pine Ventures LLC",
    neighborhood: "South Lamar",
    metro: "Austin",
    status: "Filed today",
    filed: "Dec 16",
    phone: "(512) 555-0198",
    concept: "Wood-fired pizza, 54 seats",
    address: "2410 S Lamar Blvd, Austin",
    opening: "March 2027",
    permit: "TABC BG-1184311",
    permitNote: "Wine and beer permit, filed Dec 16",
    sources: 2,
  },
  {
    id: "hanami",
    restaurant: "Hanami Handroll",
    owner: "Kenji Okafor",
    entity: "Bluebonnet Hospitality LLC",
    neighborhood: "Mueller",
    metro: "Austin",
    status: "Owner matched",
    filed: "Dec 15",
    phone: "(737) 555-0122",
    concept: "Handroll counter, 22 seats",
    address: "1801 Aldrich St, Austin",
    opening: "January 2027",
    permit: "TABC MB-1183954",
    permitNote: "Mixed beverage permit, filed Dec 15",
    sources: 3,
    note: { by: "Dana's note, Dec 15", text: "Second location. Already runs Square at the first one and wants a quote by Friday." },
  },
  {
    id: "pecan-and-ash",
    restaurant: "Pecan and Ash",
    owner: "Tasha Greer",
    entity: "Greer Family Holdings LLC",
    neighborhood: "Hyde Park",
    metro: "Austin",
    status: "Owner matched",
    filed: "Dec 15",
    phone: "(512) 555-0176",
    concept: "Smokehouse and patio, 120 seats",
    address: "4301 Duval St, Austin",
    opening: "April 2027",
    permit: "TABC MB-1183988",
    permitNote: "Mixed beverage permit, filed Dec 15",
    sources: 2,
  },
  {
    id: "verde",
    restaurant: "Verde Taqueria",
    owner: "Luis Ortega",
    entity: "LMO Restaurant Group LLC",
    neighborhood: "Holly",
    metro: "Austin",
    status: "Owner matched",
    filed: "Dec 15",
    phone: "(512) 555-0161",
    concept: "Taqueria and agave bar, 64 seats",
    address: "2109 E Cesar Chavez St, Austin",
    opening: "February 2027",
    permit: "TABC MB-1184002",
    permitNote: "Mixed beverage permit, filed Dec 15",
    sources: 3,
  },
  {
    id: "velvet-hour",
    restaurant: "The Velvet Hour",
    owner: "Priya Raman",
    entity: "Raman Hospitality LLC",
    neighborhood: "Rainey St",
    metro: "Austin",
    status: "Searching for owner",
    filed: "Dec 14",
    phone: "Not found yet",
    concept: "Cocktail lounge, 70 seats",
    address: "78 Rainey St, Austin",
    opening: "May 2027",
    permit: "TABC MB-1183811",
    permitNote: "Mixed beverage permit, filed Dec 14",
    sources: 1,
  },
  {
    id: "bayou-noodle",
    restaurant: "Bayou Noodle House",
    owner: "Minh Tran",
    entity: "Tran Brothers Kitchen LLC",
    neighborhood: "North Loop",
    metro: "Austin",
    status: "Owner matched",
    filed: "Dec 14",
    phone: "(512) 555-0109",
    concept: "Viet-Cajun noodles, 48 seats",
    address: "5312 Airport Blvd, Austin",
    opening: "March 2027",
    permit: "TABC BG-1183790",
    permitNote: "Wine and beer permit, filed Dec 14",
    sources: 2,
  },
  {
    id: "smoke-and-salt",
    restaurant: "Smoke and Salt",
    owner: "Andre Wallace",
    entity: "Wallace Pit Holdings LLC",
    neighborhood: "Montrose",
    metro: "Houston",
    status: "Filed today",
    filed: "Dec 16",
    phone: "(713) 555-0184",
    concept: "Texas barbecue, 88 seats",
    address: "1520 Westheimer Rd, Houston",
    opening: "March 2027",
    permit: "TABC MB-1184290",
    permitNote: "Mixed beverage permit, filed Dec 16",
    sources: 2,
  },
  {
    id: "lotus-bao",
    restaurant: "Lotus Bao",
    owner: "Grace Liu",
    entity: "Golden Lotus Ventures LLC",
    neighborhood: "Heights",
    metro: "Houston",
    status: "Owner matched",
    filed: "Dec 15",
    phone: "(832) 555-0137",
    concept: "Bao and tea house, 40 seats",
    address: "301 W 19th St, Houston",
    opening: "February 2027",
    permit: "TABC BG-1183977",
    permitNote: "Wine and beer permit, filed Dec 15",
    sources: 3,
  },
]

const FACETS = [
  { value: "Austin", label: "Austin" },
  { value: "Houston", label: "Houston" },
  { value: "Filed today", label: "Filed today" },
  { value: "Owner matched", label: "Owner matched" },
]

function statusBadge(status: Status) {
  if (status === "Filed today") return <Badge tone="highlight">Filed today</Badge>
  if (status === "Owner matched") return <Badge tone="positive">Owner matched</Badge>
  return <Badge tone="neutral">Searching for owner</Badge>
}

const COLUMNS: readonly TableColumn<Filing>[] = [
  {
    id: "restaurant",
    header: "Restaurant",
    cell: (row) => (
      <span className="flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold text-(--pp-ink)">{row.restaurant}</span>
        <span className="text-[13px] text-(--pp-ink-3)">{row.owner}</span>
      </span>
    ),
  },
  { id: "entity", header: "Owner entity", hideBelow: 760, cell: (row) => row.entity },
  { id: "neighborhood", header: "Neighborhood", hideBelow: 600, cell: (row) => row.neighborhood },
  { id: "status", header: "Status", width: "176px", cell: (row) => statusBadge(row.status) },
  {
    id: "filed",
    header: "Filed",
    align: "end",
    width: "88px",
    hideBelow: 440,
    cell: (row) => <span className="pp-mono text-[13px] text-(--pp-ink-2)">{row.filed}</span>,
  },
]

function OwnerProfile({ filing }: { filing: Filing }) {
  const first = filing.owner.split(" ")[0]
  const reachable = filing.phone.startsWith("(")
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        <Button
          block
          className="flex-[1_1_220px]"
          disabled={!reachable}
          focusableWhenDisabled
          onClick={() => toast(`Calling ${filing.owner}`, { description: filing.phone })}
        >
          <span>Call {first}</span>
          {reachable && <span className="pp-mono ml-auto text-[13px] font-normal opacity-85">{filing.phone}</span>}
        </Button>
        <Button
          variant="secondary"
          disabled={!reachable}
          focusableWhenDisabled
          onClick={() => toast.success(`Text queued for ${filing.owner}`, { description: "Sends after 4 PM her time" })}
        >
          Text
        </Button>
      </div>
      <CalloutPanel
        tone="highlight"
        layout="row"
        headingLevel={4}
        title={<span className="pp-mono">{filing.permit}</span>}
        description={filing.permitNote}
        media={
          <span
            aria-hidden="true"
            className="pp-mono grid size-11 place-items-center rounded-full border border-(--pp-highlight-border) text-[12px] font-medium text-(--pp-highlight-ink)"
          >
            {filing.permit.split(" ")[1]?.slice(0, 2)}
          </span>
        }
      />
      <dl className="flex flex-col text-[14px]">
        {[
          ["Concept", filing.concept],
          ["Address", filing.address],
          ["Expected opening", filing.opening],
        ].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4 border-b border-(--pp-hairline-soft) py-2.5">
            <dt className="text-(--pp-ink-3)">{term}</dt>
            <dd className="text-right text-(--pp-ink)">{value}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-(--pp-ink-3)">Cell</dt>
          <dd>
            <Badge tone={filing.sources >= 2 ? "positive" : "neutral"} dot>
              {filing.sources >= 2 ? `Verified by ${filing.sources} sources` : "One source so far"}
            </Badge>
          </dd>
        </div>
      </dl>
      {filing.note && (
        <CalloutPanel tone="muted" headingLevel={4} title={filing.note.by}>
          {filing.note.text}
        </CalloutPanel>
      )}
    </div>
  )
}

export function OpeningRadar() {
  const [filters, setFilters] = useState<string[]>(["Austin"])
  const [selected, setSelected] = useState<string | null>("casa-brava")

  const rows = useMemo(() => {
    const metros = filters.filter((value) => value === "Austin" || value === "Houston")
    const statuses: string[] = filters.filter((value) => value === "Filed today" || value === "Owner matched")
    return FILINGS.filter(
      (row) => (metros.length === 0 || metros.includes(row.metro)) && (statuses.length === 0 || statuses.includes(row.status)),
    )
  }, [filters])

  const active = rows.find((row) => row.id === selected) ?? rows[0]

  return (
    <div className="bg-white">
      <TopNav
        layout="underline"
        brand="Opening Radar"
        links={[
          { value: "feed", label: "Feed" },
          { value: "owners", label: "Owners" },
          { value: "metros", label: "Metros" },
          { value: "pricing", label: "Pricing" },
        ]}
        defaultValue="feed"
        meta={<span className="text-[14px] text-(--pp-ink-2)">Austin and Houston</span>}
        actions={
          <Button variant="ghost" size="sm">
            Sign in
          </Button>
        }
      />

      <section className="grid grid-cols-1 items-center gap-10 px-5 pt-8 pb-14 @2xl:px-8 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] @4xl:gap-12 @4xl:px-12 @4xl:pt-12">
        <div className="flex flex-col gap-5">
          <h2 className="pp-display text-[34px] leading-[1.05] text-balance @2xl:text-[42px] @5xl:text-[50px] @5xl:leading-[1.02]">Every new restaurant, before Google Maps has heard of it.</h2>
          <p className="max-w-xl text-[16px] leading-[1.6] text-(--pp-ink-2) @2xl:text-[17px]">
            Opening Radar reads yesterday's TABC filings, finds the owner behind each LLC and texts you their cell by 7 AM.
            You reach them a month or two before the first Yelp review.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            <Button size="lg">Start a free week</Button>
            <span className="text-[14px] text-(--pp-ink-3)">Then $149 a month per metro</span>
          </div>
        </div>
        <div className="relative">
          <img
            src="/photos/opening-radar-storefront.jpg"
            alt="Papered-over storefront at 1204 E 6th St, Austin"
            className="aspect-[5/4] w-full rounded-(--pp-radius-lg) object-cover"
          />
          <div className="relative z-1 -mt-12 px-3 @xl:px-6 @4xl:absolute @4xl:-bottom-8 @4xl:-left-8 @4xl:mt-0 @4xl:w-[400px] @4xl:px-0">
            <SmsAlertCard
              sender="Your 7 AM text, Wednesday"
              time="7:02 AM PT"
              rows={FILINGS.slice(0, 3).map((row, index) => ({
                id: row.id,
                title: row.restaurant,
                subtitle: `${row.owner}, ${row.neighborhood}`,
                value: row.phone,
                badge: statusBadge(row.status),
                highlighted: index === 0,
              }))}
            />
          </div>
        </div>
      </section>

      <HighlightBand
        className="mt-6"
        title={
          <>
            Fourteen filings landed overnight.
            <br />
            Eleven came with a cell number.
          </>
        }
        description="Each license is traced through the Secretary of State to a person, then ranked by how soon their kitchen starts buying."
        overlap={132}
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-(--pp-radius-lg) @5xl:grid-cols-[minmax(0,1fr)_380px] border border-(--pp-hairline) bg-white shadow-(--pp-shadow-card)">
          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 @2xl:px-6">
              <h3 className="flex items-baseline gap-2 text-[19px] font-semibold text-(--pp-ink)">
                New openings
                <span className="pp-mono text-[13px] font-normal text-(--pp-ink-3)">{rows.length}</span>
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <FilterBar aria-label="Filter filings" tone="accent" facets={FACETS} value={filters} onValueChange={setFilters} />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => toast.success("Export started", { description: `${rows.length} filings as CSV` })}
                >
                  Export CSV
                </Button>
              </div>
            </div>
            {rows.length > 0 ? (
              <SelectableTable
                aria-label="New openings"
                variant="card"
                rows={rows}
                columns={COLUMNS}
                getRowId={(row) => row.id}
                getRowLabel={(row) => row.restaurant}
                value={active?.id ?? null}
                onValueChange={(value) => value && setSelected(value)}
              />
            ) : (
              <div className="p-5 @2xl:p-8">
                <EmptyState
                  icon={SearchX}
                  title="No filings match these filters"
                  description="Clear a filter to see every opening from the last three days."
                  action={
                    <Button variant="secondary" size="sm" onClick={() => setFilters([])}>
                      Clear filters
                    </Button>
                  }
                />
              </div>
            )}
          </div>
          <aside
            aria-label={active ? `Owner profile for ${active.owner}` : "Owner profile"}
            className="flex flex-col gap-5 border-t border-(--pp-hairline) p-5 @2xl:p-6 @5xl:border-t-0 @5xl:border-l"
          >
            {active ? (
              <>
                <div className="flex flex-col gap-1">
                  <h3 className="pp-display text-[26px] leading-tight">{active.owner}</h3>
                  <p className="text-[14px] text-(--pp-ink-3)">Owner of {active.entity}</p>
                </div>
                <OwnerProfile filing={active} />
                <Drawer
                  side="right"
                  width={460}
                  title={active.owner}
                  description={`Owner of ${active.entity}`}
                  trigger={
                    <Button variant="ghost" size="sm">
                      Open full profile
                    </Button>
                  }
                >
                  <OwnerProfile filing={active} />
                </Drawer>
              </>
            ) : (
              <p className="text-[14px] text-(--pp-ink-3)">Pick a filing to see who is behind it.</p>
            )}
          </aside>
        </div>
      </HighlightBand>
      <div className="h-14" />
    </div>
  )
}
