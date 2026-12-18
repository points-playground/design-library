import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import type { RateNight, StayRange } from "../../primitives/price-rate-grid"
import { PriceRateGrid } from "./price-rate-grid"

const agent = createAgent()

const nights: RateNight[] = [
  { date: "2027-02-08", weekday: "Mon", day: 8, price: 0, status: "booked" },
  { date: "2027-02-14", weekday: "Sun", day: 14, price: 236, status: "open" },
  { date: "2027-02-15", weekday: "Mon", day: 15, price: 186, status: "open" },
  { date: "2027-02-16", weekday: "Tue", day: 16, price: 186, status: "open" },
  { date: "2027-02-17", weekday: "Wed", day: 17, price: 192, status: "open" },
  { date: "2027-02-18", weekday: "Thu", day: 18, price: 244, status: "repair" },
  { date: "2027-02-19", weekday: "Fri", day: 19, price: 268, status: "peak" },
]

const night = (day: number) => screen.getByRole("option", { name: new RegExp(`\\b${day}\\b`) })
const selectedDays = () =>
  screen
    .getAllByRole("option")
    .filter((el) => el.getAttribute("aria-selected") === "true")
    .map((el) => el.querySelector(".pp-price-rate-grid-date")?.textContent)

test("a named multiselectable listbox with unavailable nights marked", () => {
  render(<PriceRateGrid aria-label="Slip 42 nights" nights={nights} />)
  const list = screen.getByRole("listbox", { name: "Slip 42 nights" })
  expect(list).toHaveAttribute("aria-multiselectable", "true")
  expect(list).toHaveAttribute("aria-orientation", "horizontal")
  expect(night(8)).toHaveAttribute("aria-disabled", "true")
  expect(night(18)).toHaveAttribute("aria-disabled", "true")
  expect(night(16)).not.toHaveAttribute("aria-disabled")
  expect(night(19)).toHaveAttribute("data-status", "peak")
  expect(screen.getByRole("status")).toHaveTextContent("Choose your nights")
})

test("one tab stop, arrows both ways, reaching unavailable nights", async () => {
  render(<PriceRateGrid aria-label="Slip 42 nights" nights={nights} />)
  expect(screen.getAllByRole("option").filter((el) => el.getAttribute("tabindex") === "0")).toHaveLength(1)
  const user = userEvent.setup()
  await user.tab()
  expect(night(14)).toHaveFocus()
  await user.keyboard("{ArrowLeft}")
  expect(night(8)).toHaveFocus()
  await user.keyboard("{ArrowRight}{ArrowRight}")
  expect(night(15)).toHaveFocus()
  await user.keyboard("{End}")
  expect(night(19)).toHaveFocus()
  await user.keyboard("{Home}")
  expect(night(8)).toHaveFocus()
  await user.keyboard(" ")
  expect(selectedDays()).toEqual([])
})

test("Space picks a night and Shift+Arrow extends the stay with a live total", async () => {
  const onValueChange = vi.fn()
  render(<PriceRateGrid aria-label="Slip 42 nights" nights={nights} onValueChange={onValueChange} />)
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard("{ArrowRight}{ArrowRight} ")
  expect(selectedDays()).toEqual(["16"])
  expect(onValueChange).toHaveBeenLastCalledWith(
    { start: "2027-02-16", end: "2027-02-16" },
    expect.objectContaining({ reason: "item-press" }),
  )
  await user.keyboard("{Shift>}{ArrowRight}{/Shift}")
  expect(selectedDays()).toEqual(["16", "17"])
  expect(screen.getByRole("status")).toHaveTextContent("2 nights, $378")
  await user.keyboard("{Shift>}{ArrowLeft}{ArrowLeft}{/Shift}")
  expect(selectedDays()).toEqual(["15", "16"])
  await user.keyboard("{Enter}")
  expect(selectedDays()).toEqual(["15"])
})

test("click starts a stay, Shift+click extends, a range across repair is refused", async () => {
  render(<PriceRateGrid aria-label="Slip 42 nights" nights={nights} />)
  const user = userEvent.setup()
  await user.click(night(15))
  await user.keyboard("{Shift>}")
  await user.click(night(17))
  await user.keyboard("{/Shift}")
  expect(selectedDays()).toEqual(["15", "16", "17"])
  expect(night(15)).toHaveAttribute("data-range-start")
  expect(night(17)).toHaveAttribute("data-range-end")
  expect(night(16)).not.toHaveAttribute("data-range-start")
  await user.keyboard("{Shift>}")
  await user.click(night(19))
  await user.keyboard("{/Shift}")
  expect(selectedDays()).toEqual(["15", "16", "17"])
  await user.click(night(18))
  expect(selectedDays()).toEqual(["15", "16", "17"])
})

test("controlled value", async () => {
  function Controlled() {
    const [value, setValue] = useState<StayRange | null>({ start: "2027-02-16", end: "2027-02-17" })
    return (
      <>
        <PriceRateGrid aria-label="Slip 42 nights" nights={nights} value={value} onValueChange={setValue} />
        <output>{value ? `${value.start} to ${value.end}` : "none"}</output>
      </>
    )
  }
  render(<Controlled />)
  expect(selectedDays()).toEqual(["16", "17"])
  await userEvent.setup().click(night(14))
  expect(screen.getByText("2027-02-14 to 2027-02-14")).toBeInTheDocument()
  expect(selectedDays()).toEqual(["14"])
})

test("an agent can book a range and is told why a bad range fails", async () => {
  render(<PriceRateGrid aria-label="Slip 42 nights" nights={nights} />)
  const entries = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  const grid = entries.find((entry) => entry.component === "price-rate-grid")
  expect(grid?.actions).toEqual(expect.arrayContaining(["selectRange", "clear"]))

  const booked = await agent.act({
    steps: [{ ref: "Slip 42 nights", action: "selectRange", args: ["2027-02-15", "2027-02-17"] }],
  })
  expect(booked.ok, booked.error?.message).toBe(true)
  expect(selectedDays()).toEqual(["15", "16", "17"])

  const blocked = await agent.act({
    steps: [{ ref: "Slip 42 nights", action: "selectRange", args: ["2027-02-16", "2027-02-19"] }],
  })
  expect(blocked.ok).toBe(false)
  expect(blocked.error?.message).toContain("2027-02-18")

  const cleared = await agent.act({ steps: [{ ref: "Slip 42 nights", action: "clear" }] })
  expect(cleared.ok, cleared.error?.message).toBe(true)
  expect(selectedDays()).toEqual([])
})
