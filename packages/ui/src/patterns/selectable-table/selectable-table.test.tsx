import { act, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { SelectableTable, type TableColumn } from "./selectable-table"

const agent = createAgent()

interface Filing {
  id: string
  restaurant: string
  owner: string
  entity: string
  filed: string
}

const filings: Filing[] = [
  { id: "casa-brava", restaurant: "Casa Brava", owner: "Maria Delgado", entity: "Oak Street Hospitality LLC", filed: "Dec 16" },
  { id: "little-ember", restaurant: "Little Ember Pizza", owner: "Jordan Pike", entity: "Pike and Pine Ventures LLC", filed: "Dec 16" },
  { id: "hanami", restaurant: "Hanami Handroll", owner: "Kenji Okafor", entity: "Bluebonnet Hospitality LLC", filed: "Dec 15" },
]

const columns: TableColumn<Filing>[] = [
  { id: "restaurant", header: "Restaurant", cell: (row) => row.restaurant },
  { id: "entity", header: "Owner entity", cell: (row) => row.entity },
  { id: "filed", header: "Filed", cell: (row) => row.filed, align: "end" },
]

function Table(props: Partial<Parameters<typeof SelectableTable<Filing>>[0]>) {
  return (
    <SelectableTable
      aria-label="New openings"
      rows={filings}
      getRowId={(row) => row.id}
      getRowLabel={(row) => row.restaurant}
      columns={columns}
      {...props}
    />
  )
}

const row = (name: string) => screen.getByRole("row", { name: new RegExp(name) })
const cell = (name: string) => screen.getByRole("gridcell", { name })

test("renders a named grid with sentence case headers and row selection state", () => {
  render(<Table defaultValue="little-ember" />)
  const grid = screen.getByRole("grid", { name: "New openings" })
  expect(within(grid).getAllByRole("columnheader").map((el) => el.textContent)).toEqual([
    "Restaurant",
    "Owner entity",
    "Filed",
  ])
  expect(row("Little Ember Pizza")).toHaveAttribute("aria-selected", "true")
  expect(row("Little Ember Pizza")).toHaveAttribute("data-selected")
  expect(row("Casa Brava")).toHaveAttribute("aria-selected", "false")
  expect(row("Casa Brava")).not.toHaveAttribute("data-selected")
})

test("has exactly one tab stop and arrows move through rows and columns both ways", async () => {
  render(<Table />)
  const tabbable = screen.getAllByRole("gridcell").filter((el) => el.getAttribute("tabindex") === "0")
  expect(tabbable).toHaveLength(1)
  const user = userEvent.setup()
  await user.tab()
  expect(cell("Casa Brava")).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  expect(cell("Little Ember Pizza")).toHaveFocus()
  await user.keyboard("{ArrowDown}{ArrowDown}")
  expect(cell("Hanami Handroll")).toHaveFocus()
  await user.keyboard("{ArrowUp}")
  expect(cell("Little Ember Pizza")).toHaveFocus()
  await user.keyboard("{ArrowRight}")
  expect(cell("Pike and Pine Ventures LLC")).toHaveFocus()
  await user.keyboard("{ArrowLeft}")
  expect(cell("Little Ember Pizza")).toHaveFocus()
  await user.keyboard("{End}")
  expect(within(row("Little Ember Pizza")).getByRole("gridcell", { name: "Dec 16" })).toHaveFocus()
  await user.keyboard("{Home}")
  expect(cell("Little Ember Pizza")).toHaveFocus()
  await user.keyboard("{Control>}{End}{/Control}")
  expect(within(row("Hanami Handroll")).getByRole("gridcell", { name: "Dec 15" })).toHaveFocus()
  expect(screen.getAllByRole("gridcell").filter((el) => el.getAttribute("tabindex") === "0")).toHaveLength(1)
})

test("Enter and Space select the focused row, click selects too", async () => {
  const onValueChange = vi.fn()
  render(<Table onValueChange={onValueChange} />)
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard("{ArrowDown}{Enter}")
  expect(row("Little Ember Pizza")).toHaveAttribute("aria-selected", "true")
  expect(onValueChange).toHaveBeenLastCalledWith("little-ember", expect.objectContaining({ reason: "item-press" }))
  await user.keyboard("{ArrowDown} ")
  expect(row("Hanami Handroll")).toHaveAttribute("aria-selected", "true")
  expect(row("Little Ember Pizza")).toHaveAttribute("aria-selected", "false")
  await user.click(cell("Oak Street Hospitality LLC"))
  expect(row("Casa Brava")).toHaveAttribute("aria-selected", "true")
})

test("controlled selection drives a detail panel", async () => {
  function WithPanel() {
    const [value, setValue] = useState<string | null>("casa-brava")
    const selected = filings.find((filing) => filing.id === value)
    return (
      <>
        <Table value={value} onValueChange={setValue} />
        <output>{selected?.owner ?? "Nobody"}</output>
      </>
    )
  }
  render(<WithPanel />)
  expect(screen.getByRole("status")).toHaveTextContent("Maria Delgado")
  await userEvent.setup().click(cell("Hanami Handroll"))
  expect(screen.getByRole("status")).toHaveTextContent("Kenji Okafor")
  expect(row("Hanami Handroll")).toHaveAttribute("aria-selected", "true")
})

test("focus moves to the neighbor row when the focused row is filtered out", async () => {
  function Filtered() {
    const [hidden, setHidden] = useState<string[]>([])
    return (
      <>
        <Table rows={filings.filter((filing) => !hidden.includes(filing.id))} />
        <button type="button" onClick={() => setHidden(["little-ember"])}>
          Hide
        </button>
      </>
    )
  }
  render(<Filtered />)
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard("{ArrowDown}")
  expect(cell("Little Ember Pizza")).toHaveFocus()
  act(() => screen.getByRole("button", { name: "Hide" }).click())
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)))
  expect(cell("Hanami Handroll")).toHaveFocus()
})

test("renders a ledger footer with a cell per column", () => {
  render(<Table variant="ledger" footer={(column) => (column.id === "restaurant" ? "3 filings" : null)} />)
  expect(screen.getByRole("grid")).toHaveAttribute("data-variant", "ledger")
  expect(screen.getByText("3 filings")).toBeInTheDocument()
})

test("an agent can select and clear a row by its name", async () => {
  render(<Table />)
  const entries = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  const table = entries.find((entry) => entry.component === "selectable-table")
  expect(table?.label).toBe("New openings")
  expect(table?.actions).toEqual(expect.arrayContaining(["select", "clear"]))

  const picked = await agent.act({ steps: [{ ref: "New openings", action: "select", args: ["hanami"] }] })
  expect(picked.ok, picked.error?.message).toBe(true)
  expect(row("Hanami Handroll")).toHaveAttribute("aria-selected", "true")

  const wrong = await agent.act({ steps: [{ ref: "New openings", action: "select", args: ["velvet-hour"] }] })
  expect(wrong.ok).toBe(false)

  const cleared = await agent.act({ steps: [{ ref: "New openings", action: "clear" }] })
  expect(cleared.ok, cleared.error?.message).toBe(true)
  expect(row("Hanami Handroll")).toHaveAttribute("aria-selected", "false")
})

test("drops hideBelow columns while the container is narrow and brings them back when it widens", () => {
  let notify: () => void = () => {}
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        notify = callback
      }
      observe() {}
      disconnect() {}
    },
  )
  let width = 360
  const spy = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(() => width)
  try {
    render(
      <div>
        <Table columns={[columns[0]!, { ...columns[1]!, hideBelow: 600 }, columns[2]!]} />
      </div>,
    )
    const table = screen.getByRole("grid", { name: "New openings" })
    expect(within(table).queryByRole("columnheader", { name: "Owner entity" })).toBeNull()
    expect(within(table).getAllByRole("columnheader")).toHaveLength(2)
    expect(table).toHaveAttribute("data-condensed")

    width = 900
    act(() => notify())
    expect(within(table).getByRole("columnheader", { name: "Owner entity" })).toBeInTheDocument()
    expect(table).not.toHaveAttribute("data-condensed")
  } finally {
    spy.mockRestore()
    vi.unstubAllGlobals()
  }
})

function MultiTable({ onValuesChange }: { onValuesChange?: (values: string[]) => void }) {
  const [values, setValues] = useState<string[]>(["casa-brava"])
  return (
    <>
      <SelectableTable
        aria-label="Tag sheet lots"
        rows={filings}
        getRowId={(row) => row.id}
        getRowLabel={(row) => row.restaurant}
        columns={columns}
        selectionMode="multiple"
        values={values}
        onValuesChange={(next) => {
          setValues(next)
          onValuesChange?.(next)
        }}
        getRowDisabled={(row) => row.id === "hanami"}
      />
      <output>{values.join(",")}</output>
    </>
  )
}

test("multiple mode toggles rows by click and Space, skips disabled rows and selects all", async () => {
  const user = userEvent.setup()
  render(<MultiTable />)
  const grid = screen.getByRole("grid", { name: "Tag sheet lots" })
  expect(grid).toHaveAttribute("aria-multiselectable", "true")
  const selectAll = screen.getByRole("checkbox", { name: "Select all rows" })
  expect(selectAll).toHaveAttribute("aria-checked", "mixed")

  await user.click(within(grid).getByRole("gridcell", { name: "Little Ember Pizza" }))
  expect(document.querySelector("output")).toHaveTextContent("casa-brava,little-ember")
  expect(selectAll).toHaveAttribute("aria-checked", "true")

  await user.click(within(grid).getByRole("gridcell", { name: "Hanami Handroll" }))
  expect(document.querySelector("output")).toHaveTextContent("casa-brava,little-ember")
  expect(within(grid).getAllByRole("row")[3]).toHaveAttribute("aria-disabled", "true")

  within(grid).getByRole("gridcell", { name: "Casa Brava" }).focus()
  await user.keyboard(" ")
  expect(document.querySelector("output")).toHaveTextContent(/^little-ember$/)

  await user.click(selectAll)
  expect(document.querySelector("output")).toHaveTextContent("casa-brava,little-ember")
  await user.click(selectAll)
  expect(document.querySelector("output")).toBeEmptyDOMElement()
})
