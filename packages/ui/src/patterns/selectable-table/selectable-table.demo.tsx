import { useState, type ReactNode } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { SelectableTable, type SelectableTableVariant, type TableColumn } from "./selectable-table"

interface Filing {
  id: string
  restaurant: string
  owner: string
  entity: string
  neighborhood: string
  status: "Filed today" | "Owner matched" | "Searching for owner"
  filed: string
}

const filings: Filing[] = [
  { id: "casa-brava", restaurant: "Casa Brava", owner: "Maria Delgado", entity: "Oak Street Hospitality LLC", neighborhood: "East 6th", status: "Filed today", filed: "Dec 16" },
  { id: "little-ember", restaurant: "Little Ember Pizza", owner: "Jordan Pike", entity: "Pike and Pine Ventures LLC", neighborhood: "South Lamar", status: "Filed today", filed: "Dec 16" },
  { id: "hanami", restaurant: "Hanami Handroll", owner: "Kenji Okafor", entity: "Bluebonnet Hospitality LLC", neighborhood: "Mueller", status: "Owner matched", filed: "Dec 15" },
  { id: "pecan-ash", restaurant: "Pecan and Ash", owner: "Tasha Greer", entity: "Greer Family Holdings LLC", neighborhood: "Hyde Park", status: "Owner matched", filed: "Dec 15" },
  { id: "verde", restaurant: "Verde Taqueria", owner: "Luis Ortega", entity: "LMO Restaurant Group LLC", neighborhood: "Holly", status: "Owner matched", filed: "Dec 15" },
  { id: "velvet-hour", restaurant: "The Velvet Hour", owner: "Priya Raman", entity: "Raman Hospitality LLC", neighborhood: "Rainey St", status: "Searching for owner", filed: "Dec 14" },
  { id: "bayou-noodle", restaurant: "Bayou Noodle House", owner: "Minh Tran", entity: "Tran Brothers Kitchen LLC", neighborhood: "North Loop", status: "Owner matched", filed: "Dec 14" },
]

const tone = { "Filed today": "new", "Owner matched": "positive", "Searching for owner": "neutral" } as const

const filingColumns: TableColumn<Filing>[] = [
  {
    id: "restaurant",
    header: "Restaurant",
    width: "24%",
    cell: (row) => (
      <>
        <span className="pp-table-primary">{row.restaurant}</span>
        <span className="pp-table-secondary">{row.owner}</span>
      </>
    ),
  },
  { id: "entity", header: "Owner entity", width: "28%", hideBelow: 720, cell: (row) => row.entity },
  { id: "neighborhood", header: "Neighborhood", hideBelow: 600, cell: (row) => row.neighborhood },
  {
    id: "status",
    header: "Status",
    width: "20%",
    cell: (row) => (
      <span className="pp-table-status" data-tone={tone[row.status]}>
        {row.status}
      </span>
    ),
  },
  { id: "filed", header: "Filed", align: "end", width: "10%", cell: (row) => <span className="pp-mono">{row.filed}</span> },
]

interface Lot {
  id: string
  lot: string
  item: string
  sold: string
  estimate: number
  hammer: number
}

const lots: Lot[] = [
  { id: "0007", lot: "0007", item: "1968 Danish teak credenza", sold: "Sat 9:14 AM", estimate: 250, hammer: 950 },
  { id: "0388", lot: "0388", item: "Ohio River landscape, oil", sold: "Sat 11:40 AM", estimate: 400, hammer: 540 },
  { id: "0240", lot: "0240", item: "Brass sunburst wall clock", sold: "Fri 2:05 PM", estimate: 190, hammer: 285 },
  { id: "0112", lot: "0112", item: "Pyrex Butterprint, set of four", sold: "Fri 9:02 AM", estimate: 120, hammer: 165 },
  { id: "0519", lot: "0519", item: "Kitchen and pantry, 64 lots", sold: "Fri to Sun", estimate: 1900, hammer: 2310 },
]

const usd = (n: number) => `$${n.toLocaleString("en-US")}`

const lotColumns: TableColumn<Lot>[] = [
  { id: "lot", header: "Lot", width: "10%", cell: (row) => <span className="pp-mono">{row.lot}</span> },
  { id: "item", header: "Item", width: "38%", cell: (row) => <span className="pp-display">{row.item}</span> },
  { id: "sold", header: "Sold", hideBelow: 640, cell: (row) => row.sold },
  { id: "estimate", header: "Estimate", align: "end", hideBelow: 520, cell: (row) => <span className="pp-mono">{usd(row.estimate)}</span> },
  { id: "hammer", header: "Hammer", align: "end", cell: (row) => <strong className="pp-mono">{usd(row.hammer)}</strong> },
  { id: "change", header: "Change", align: "end", hideBelow: 420, cell: (row) => <span className="pp-mono">+{usd(row.hammer - row.estimate)}</span> },
]

const lotTotals: Record<string, string> = {
  item: "1,042 lots, settled Sunday 9 PM",
  estimate: "$12,300",
  hammer: "$18,420",
  change: "+$6,120",
}

export const meta: DemoMeta = {
  slug: "selectable-table",
  name: "Selectable table",
  category: "Data and product patterns",
  description:
    "A data grid with one tab stop, arrow keys through rows and columns, and either one selected row that drives a detail panel or a checkbox column for picking many rows at once.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/core", "@ui-sdk/react/primitive"],
  behaviors: ["definePrimitive", "createRovingFocus", "createSelection", "createFocusRecovery", "createChange"],
  keyboard: [
    { keys: "Tab", action: "Enters the grid on the last focused cell" },
    { keys: "Up and Down", action: "Moves between rows" },
    { keys: "Left and Right", action: "Moves between columns" },
    { keys: "Home and End", action: "First or last cell in the row, with Control for the whole grid" },
    { keys: "Enter or Space", action: "Selects the focused row" },
  ],
  controls: {
    data: { type: "select", label: "Data", options: ["Opening Radar", "Estate Comp"], default: "Opening Radar" },
    variant: { type: "select", label: "Variant", options: ["card", "ledger"], default: "card" },
    hideNew: { type: "boolean", label: "Hide filed today", default: false },
    footer: { type: "boolean", label: "Total row", default: false },
    selection: { type: "select", label: "Selection", options: ["single", "multiple"], default: "single" },
  },
  code: (v) =>
    `<SelectableTable\n  aria-label="New openings"\n  variant="${str(v, "variant", "card")}"\n  rows={filings}\n  getRowId={(row) => row.id}\n  getRowLabel={(row) => row.restaurant}\n  columns={columns}\n  value={selected}\n  onValueChange={setSelected}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [filing, setFiling] = useState<string | null>("casa-brava")
  const [lot, setLot] = useState<string | null>("0007")
  const [picked, setPicked] = useState<string[]>(["casa-brava", "little-ember"])
  const [pickedLots, setPickedLots] = useState<string[]>(["0007"])
  const multiple = str(values, "selection") === "multiple"
  const variant = str(values, "variant", "card") as SelectableTableVariant
  const footer = bool(values, "footer")
  const wrap = (node: ReactNode) => (variant === "card" ? <div className="pp-table-card" data-wide="">{node}</div> : node)

  if (str(values, "data") === "Estate Comp") {
    const selected = lots.find((row) => row.id === lot)
    return (
      <div className="pp-demo-stack">
        {wrap(
          <SelectableTable
            aria-label="Hale family settlement"
            variant={variant}
            rows={lots}
            getRowId={(row) => row.id}
            getRowLabel={(row) => row.item}
            columns={lotColumns}
            value={lot}
            onValueChange={setLot}
            selectionMode={multiple ? "multiple" : "single"}
            values={pickedLots}
            onValuesChange={setPickedLots}
            selectAllLabel="Select every lot for the tag sheet"
            getRowDisabled={(row) => row.id === "0519"}
            footer={footer ? (column) => lotTotals[column.id] ?? null : undefined}
          />,
        )}
        <p className="pp-table-detail">
          {multiple ? (
            <>
              <strong>{pickedLots.length} {pickedLots.length === 1 ? "lot" : "lots"}</strong> on the next tag sheet. Kitchen and pantry
              is already tagged.
            </>
          ) : selected ? (
            <>
              <strong>Lot {selected.lot}</strong> hammered at {usd(selected.hammer)}, {usd(selected.hammer - selected.estimate)} over the estimate.
            </>
          ) : (
            "Choose a lot to see its comps."
          )}
        </p>
      </div>
    )
  }

  const rows = bool(values, "hideNew") ? filings.filter((row) => row.status !== "Filed today") : filings
  const selected = rows.find((row) => row.id === filing)
  return (
    <div className="pp-demo-stack">
      {wrap(
        <SelectableTable
          aria-label="New openings"
          variant={variant}
          rows={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.restaurant}
          columns={filingColumns}
          value={filing}
          onValueChange={setFiling}
          selectionMode={multiple ? "multiple" : "single"}
          values={picked}
          onValuesChange={setPicked}
          selectAllLabel="Select every filing"
          getRowDisabled={(row) => row.status === "Searching for owner"}
          footer={footer ? `${rows.length} filings in Austin, 11 with a cell number` : undefined}
        />,
      )}
      <p className="pp-table-detail">
        {multiple ? (
          <>
            <strong>{picked.length} {picked.length === 1 ? "owner" : "owners"}</strong> in the next text batch. Filings still searching
            for an owner can't be texted yet.
          </>
        ) : selected ? (
          <>
            <strong>{selected.owner}</strong>, owner of {selected.entity}
          </>
        ) : (
          "Choose a filing to open the owner profile."
        )}
      </p>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-table-card">
      <SelectableTable
        aria-label="Preview openings"
        rows={filings.slice(0, 3)}
        getRowId={(row) => row.id}
        getRowLabel={(row) => row.restaurant}
        columns={[{ ...filingColumns[0]!, width: undefined }, { ...filingColumns[4]!, width: "96px" }]}
        defaultValue="casa-brava"
      />
    </div>
  )
}
