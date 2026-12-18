import {
  Badge,
  Button,
  CalloutPanel,
  Dialog,
  DialogClose,
  ProgressBar,
  SelectableTable,
  Separator,
  SpreadMetric,
  TopNav,
  toast,
  type TableColumn,
} from "@pp/ui"
import { useState } from "react"

interface Lot {
  id: string
  lot: string
  item: string
  highValue?: boolean
  sold: string
  estimate: number
  hammer: number
}

const LEDGER: readonly Lot[] = [
  { id: "0007", lot: "0007", item: "1968 Danish teak credenza", highValue: true, sold: "Sat 9:14 AM", estimate: 250, hammer: 950 },
  { id: "0388", lot: "0388", item: "Ohio River landscape, oil", highValue: true, sold: "Sat 11:40 AM", estimate: 400, hammer: 540 },
  { id: "0240", lot: "0240", item: "Brass sunburst wall clock", sold: "Fri 2:05 PM", estimate: 190, hammer: 285 },
  { id: "0112", lot: "0112", item: "Pyrex Butterprint, set of four", sold: "Fri 9:02 AM", estimate: 120, hammer: 165 },
  { id: "0519", lot: "0519", item: "Kitchen and pantry, 64 lots", sold: "Fri to Sun", estimate: 1900, hammer: 2310 },
  { id: "0602", lot: "0602", item: "Jewelry box, 31 pieces", sold: "Sat to Sun", estimate: 2800, hammer: 3640 },
  { id: "0733", lot: "0733", item: "Records, 212 LPs", sold: "Fri to Sun", estimate: 1100, hammer: 1240 },
  { id: "rest", lot: "", item: "Everything else, 731 lots", sold: "Fri to Sun", estimate: 5540, hammer: 9290 },
]

const GALLERY = [
  { lot: "0112", title: "Pyrex Butterprint, set of four", comps: "5 sold comps, $180 to $240", tag: 165, photo: "/photos/estate-pyrex.jpg", alt: "Four nesting turquoise Pyrex Butterprint bowls on linen", status: "Sold Friday" },
  { lot: "0240", title: "Brass sunburst wall clock", comps: "4 sold comps, $310 to $420", tag: 285, photo: "/photos/estate-clock.jpg", alt: "A brass sunburst wall clock on a plaster wall", delta: 95 },
  { lot: "0388", title: "Ohio River landscape, oil, 1920s", comps: "3 sold comps, $600 to $900", tag: 540, photo: "/photos/estate-landscape.jpg", alt: "A gilt-framed oil landscape of a river valley leaning on a wall", status: "Sold Saturday", highValue: true },
]

const usd = (value: number) => `$${value.toLocaleString("en-US")}`
const totalEstimate = LEDGER.reduce((sum, row) => sum + row.estimate, 0)
const totalHammer = LEDGER.reduce((sum, row) => sum + row.hammer, 0)
const FAMILY_SHARE = 0.7
const familyPayout = Math.round(totalHammer * FAMILY_SHARE)

const COLUMNS: readonly TableColumn<Lot>[] = [
  { id: "lot", header: "Lot", width: "9%", hideBelow: 520, cell: (row) => <span className="pp-mono text-[13px] text-(--pp-ink-3)">{row.lot}</span> },
  {
    id: "item",
    header: "Item",
    width: "40%",
    cell: (row) => (
      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className="pp-display text-[17px]">{row.item}</span>
        {row.highValue && (
          <Badge tone="secondary" shape="pill" size="sm">
            High-value find
          </Badge>
        )}
      </span>
    ),
  },
  { id: "sold", header: "Sold", hideBelow: 760, cell: (row) => <span className="text-[13px] text-(--pp-ink-2)">{row.sold}</span> },
  { id: "estimate", header: "Estimate", align: "end", hideBelow: 600, cell: (row) => <span className="pp-mono text-[14px] text-(--pp-ink-3)">{usd(row.estimate)}</span> },
  { id: "hammer", header: "Hammer", align: "end", cell: (row) => <span className="pp-mono text-[14px] font-medium text-(--pp-ink)">{usd(row.hammer)}</span> },
  {
    id: "change",
    header: "Change",
    align: "end",
    hideBelow: 440,
    cell: (row) => <SpreadMetric variant="inline" value={row.hammer - row.estimate} label="Change versus estimate" />,
  },
]

function footerCell(column: TableColumn<Lot>) {
  switch (column.id) {
    case "item":
      return <span className="pp-display text-[18px]">1,042 lots, settled Sunday 9 PM</span>
    case "estimate":
      return <span className="pp-mono text-[14px] text-(--pp-ink-3)">{usd(totalEstimate)}</span>
    case "hammer":
      return <span className="pp-mono text-[14px] font-semibold">{usd(totalHammer)}</span>
    case "change":
      return <SpreadMetric variant="inline" value={totalHammer - totalEstimate} label="Total change versus estimate" />
    default:
      return null
  }
}

export function EstateComp() {
  const [selected, setSelected] = useState<string | null>("0007")
  const [sent, setSent] = useState(false)
  const lot = LEDGER.find((row) => row.id === selected)

  return (
    <div className="bg-white">
      <TopNav
        layout="masthead"
        brand="Estate Comp"
        links={[
          { value: "furniture", label: "Furniture" },
          { value: "glass", label: "Glass and Pyrex" },
          { value: "ceramics", label: "Ceramics" },
          { value: "art", label: "Art and frames" },
          { value: "jewelry", label: "Jewelry" },
          { value: "records", label: "Records" },
          { value: "sold", label: "Sold this week" },
        ]}
        defaultValue="sold"
        meta={<span className="text-[13px] text-(--pp-ink-2)">Sale 214 at 88 Oak St, Columbus, Ohio</span>}
        actions={
          <span className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              Search lots
            </Button>
            <Button variant="ghost" size="sm">
              My sale list
            </Button>
          </span>
        }
      />

      <section className="flex flex-col gap-6 px-5 pt-8 pb-8 @2xl:px-8 @4xl:px-12 @4xl:pt-12">
        <h2 className="pp-display text-[40px] leading-[1.04] text-balance @2xl:text-[52px] @5xl:text-[68px] @5xl:leading-[1.02]">The Oak St. house, priced by Friday.</h2>
        <div className="flex flex-col items-start justify-between gap-6 @4xl:flex-row @4xl:items-end @4xl:gap-10">
          <p className="max-w-xl text-[16px] leading-[1.6] text-(--pp-ink-2) @2xl:text-[17px]">
            Photograph every room on Monday. By Friday each piece has a name, three eBay sold comps and a Square tag, and
            the family's payout writes itself on Sunday night.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[14px] text-(--pp-ink-3)">For estate sale companies in Ohio</span>
            <Button size="lg" className="rounded-full">
              Price my next house
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery" className="flex flex-col gap-6 px-5 pt-6 pb-10 @2xl:px-8 @4xl:px-12">
        <h3 id="gallery" className="pp-display text-[26px] leading-tight text-balance @2xl:text-[34px]">
          Everything else in the house got the same treatment.
        </h3>
        <ul className="grid grid-cols-1 gap-8 @xl:grid-cols-2 @4xl:grid-cols-3">
          {GALLERY.map((item) => (
            <li key={item.lot} className="flex flex-col gap-3">
              <img src={item.photo} alt={item.alt} className="aspect-[8/7] w-full rounded-(--pp-radius-sm) object-cover" />
              <div className="flex items-center gap-2 pt-1">
                <span className="pp-mono text-[12.5px] text-(--pp-ink-3)">Lot {item.lot}</span>
                {item.highValue && (
                  <Badge tone="secondary" shape="pill" size="sm">
                    High-value find
                  </Badge>
                )}
              </div>
              <h4 className="pp-display text-[22px] leading-tight">{item.title}</h4>
              <p className="text-[13.5px] text-(--pp-ink-2)">{item.comps}</p>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="flex items-baseline gap-2">
                  <span className="text-[13px] text-(--pp-ink-3)">Tag</span>
                  <span className="pp-mono text-[15px] font-medium">{usd(item.tag)}</span>
                </span>
                {item.delta ? (
                  <SpreadMetric value={item.delta} suffix="vs estimate" label="Tag versus estimate" />
                ) : (
                  <Badge tone="neutral" shape="pill" size="sm">
                    {item.status}
                  </Badge>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="settlement" className="flex flex-col gap-6 px-5 pt-8 pb-14 @2xl:px-8 @4xl:px-12">
        <h3 id="settlement" className="pp-display text-[32px] leading-tight text-balance @2xl:text-[44px]">
          Sunday night, the family is paid.
        </h3>
        <div className="grid grid-cols-1 items-start gap-10 @5xl:grid-cols-[minmax(0,1fr)_340px]">
          <SelectableTable
            aria-label="Hale family settlement ledger"
            variant="ledger"
            rows={LEDGER}
            columns={COLUMNS}
            getRowId={(row) => row.id}
            getRowLabel={(row) => row.item}
            value={selected}
            onValueChange={setSelected}
            footer={footerCell}
          />
          <div className="flex flex-col gap-4">
            <CalloutPanel tone="deep" headingLevel={4} title="Paid to the Hale family">
              <div className="flex flex-col gap-4">
                <p className="pp-display text-[44px] leading-none text-(--pp-band-fg) @md:text-[52px]">{usd(familyPayout)}</p>
                <ProgressBar tone="inverse" value={FAMILY_SHARE * 100} aria-label="Family share of the hammer total" />
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-(--pp-band-muted)">
                  <span>Family, 70%</span>
                  <span>
                    Your fee, 30%: <span className="pp-mono">{usd(totalHammer - familyPayout)}</span>
                  </span>
                </div>
                <p className="text-[14px] leading-[1.55] text-(--pp-band-muted)">
                  Square sales sync by item name, so the Hales get a line for every piece instead of a single total.
                </p>
                <Dialog
                  title="Send the settlement to the Hale family?"
                  description={`${usd(familyPayout)} goes to the account ending 4471 tonight, with a ledger of all 1,042 lots.`}
                  trigger={
                    <Button variant="inverse" block disabled={sent} focusableWhenDisabled>
                      {sent ? "Settlement sent" : "Send the settlement"}
                    </Button>
                  }
                  footer={
                    <>
                      <DialogClose variant="secondary">Keep reviewing</DialogClose>
                      <DialogClose
                        variant="primary"
                        data-agent-confirm={`Sends ${usd(familyPayout)} to the Hale family`}
                        onClick={() => {
                          setSent(true)
                          toast.success("Settlement sent", { description: `${usd(familyPayout)} to the Hale family` })
                        }}
                      >
                        Pay the Hales now
                      </DialogClose>
                    </>
                  }
                />
                <Button variant="outline-inverse" block onClick={() => toast("Printing 212 Square tags", { description: "For 14 Elm Ct, next Monday" })}>
                  Print Square tags for the next house
                </Button>
              </div>
            </CalloutPanel>
            {lot && (
              <CalloutPanel tone="muted" headingLevel={4} title={lot.lot ? `Lot ${lot.lot}` : "Remaining lots"}>
                <div className="flex flex-col gap-1.5 text-[14px]">
                  <span className="pp-display text-[18px] text-(--pp-ink)">{lot.item}</span>
                  <span className="text-(--pp-ink-2)">
                    Sold {lot.sold}, hammer <span className="pp-mono">{usd(lot.hammer)}</span> against an estimate of{" "}
                    <span className="pp-mono">{usd(lot.estimate)}</span>.
                  </span>
                </div>
              </CalloutPanel>
            )}
          </div>
        </div>
        <Separator variant="double" />
      </section>
    </div>
  )
}
