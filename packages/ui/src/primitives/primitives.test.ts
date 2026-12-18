import { checkDirection, checkServer, mount } from "@ui-sdk/core/testing"
import { expect, test } from "vitest"
import { filterBar } from "./filter-bar"
import { priceRateGrid, type RateNight } from "./price-rate-grid"
import { cellKey, selectableTable } from "./selectable-table"

const facets = [
  { value: "track", label: "Track loaders" },
  { value: "hours", label: "Under 3,500 hrs" },
  { value: "closing", label: "Closing in 48 hours" },
]
const filterMarkup = `<root aria-label="Deal filters"><list>${facets
  .map((facet) => `<chip value="${facet.value}">${facet.label}</chip>`)
  .join("")}</list><clear>Clear all</clear></root>`

const rows = [
  { value: "casa", label: "Casa Brava" },
  { value: "ember", label: "Little Ember Pizza" },
  { value: "hanami", label: "Hanami Handroll" },
]
const columns = ["name", "filed"]
const tableMarkup = `<root aria-label="New openings">${rows
  .map(
    (row, index) =>
      `<row value="${row.value}">${columns
        .map(
          (column) =>
            `<cell value="${cellKey(row.value, column)}" row="${row.value}" column="${column}" row-index="${index}">${row.label} ${column}</cell>`,
        )
        .join("")}</row>`,
  )
  .join("")}</root>`

const nights: RateNight[] = [
  { date: "2027-02-15", weekday: "Mon", day: 15, price: 186, status: "open" },
  { date: "2027-02-16", weekday: "Tue", day: 16, price: 186, status: "open" },
  { date: "2027-02-17", weekday: "Wed", day: 17, price: 192, status: "open" },
  { date: "2027-02-18", weekday: "Thu", day: 18, price: 244, status: "booked" },
  { date: "2027-02-19", weekday: "Fri", day: 19, price: 268, status: "peak" },
]
const gridMarkup = `<root><list aria-label="Slip 42 nights">${nights
  .map((night) => `<night value="${night.date}">${night.day}</night>`)
  .join("")}</list><summary></summary></root>`

test("filter bar: arrows rove, Space toggles, Clear all clears with a reason", async () => {
  const view = mount(filterBar, { facets }, filterMarkup)
  try {
    expect(view.part("clear")?.isConnected).toBe(false)
    await view.keys("Tab", "ArrowRight", "Space")
    expect(view.state.value).toEqual(["hours"])
    expect(view.part("chip", "hours")).toHaveAttribute("aria-pressed", "true")
    expect(view.part("chip", "track")).toHaveAttribute("aria-pressed", "false")
    await view.keys("ArrowRight", "Enter", "ArrowLeft", "ArrowLeft")
    expect(view.state.value).toEqual(["hours", "closing"])
    expect(document.activeElement).toBe(view.part("chip", "track"))
    expect(view.changes.at(-1)).toMatchObject({ key: "value", source: "keyboard" })
    await view.click(view.part("clear")!)
    await view.settle()
    expect(view.state.value).toEqual([])
    expect(view.changes.at(-1)).toMatchObject({ key: "value", reason: "clear-all" })
  } finally {
    view.unmount()
  }
})

test("selectable table: Down/Up between rows, Enter selects the row", async () => {
  const view = mount(selectableTable, { items: rows, columns }, tableMarkup)
  try {
    await view.keys("Tab", "ArrowDown", "ArrowDown", "ArrowUp", "ArrowRight", "Enter")
    expect(view.state.value).toBe("ember")
    expect(document.activeElement).toBe(view.part("cell", cellKey("ember", "filed")))
    expect(view.part("row", "ember")).toHaveAttribute("aria-selected", "true")
    await view.keys("Home", "ArrowDown", "Space")
    expect(view.state.value).toBe("hanami")
    expect(view.changes.at(-1)).toMatchObject({ key: "value", reason: "item-press", source: "keyboard" })
  } finally {
    view.unmount()
  }
})

test("price rate grid: Shift+Arrow grows a stay and stops at a booked night", async () => {
  const view = mount(priceRateGrid, { nights }, gridMarkup)
  try {
    await view.keys("Tab", "Space", "Shift+ArrowRight", "Shift+ArrowRight")
    expect(view.state.value).toEqual({ start: "2027-02-15", end: "2027-02-17" })
    await view.keys("Shift+ArrowRight")
    expect(view.state.value).toEqual({ start: "2027-02-15", end: "2027-02-17" })
    expect(view.part("night", "2027-02-18")).toHaveAttribute("aria-disabled", "true")
  } finally {
    view.unmount()
  }
})

test("all three render on the server with exactly one tab stop", () => {
  const filterHtml = checkServer(filterBar, { facets, defaultValue: ["hours"] }, filterMarkup)
  expect(filterHtml.match(/tabindex="0"/g)).toHaveLength(1)
  const tableHtml = checkServer(selectableTable, { items: rows, columns, defaultValue: "ember" }, tableMarkup)
  expect(tableHtml.match(/tabindex="0"/g)).toHaveLength(1)
  expect(tableHtml).toContain('aria-selected="true"')
  const gridHtml = checkServer(priceRateGrid, { nights }, gridMarkup)
  expect(gridHtml.match(/tabindex="0"/g)).toHaveLength(1)
})

test("Left and Right swap in right to left", async () => {
  await checkDirection(filterBar, { facets }, filterMarkup)
  await checkDirection(selectableTable, { items: rows, columns }, tableMarkup)
  await checkDirection(priceRateGrid, { nights }, gridMarkup)
})
