import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import type { ComponentProps } from "react"
import { expect, test, vi } from "vitest"
import { RateCalendar } from "./rate-calendar"
import { REGATTA_WEEK, SLIP_42_NOTES, SLIP_42_RATES, SLIP_42_UNAVAILABLE } from "./rate-calendar.demo"

const agent = createAgent()

function Slip42(props: Partial<ComponentProps<typeof RateCalendar>>) {
  return (
    <RateCalendar
      month="2027-02"
      today="2027-02-11"
      title={(month) => `${month}, Slip 42`}
      rates={SLIP_42_RATES}
      notes={SLIP_42_NOTES}
      unavailable={SLIP_42_UNAVAILABLE}
      peak={REGATTA_WEEK}
      {...props}
    />
  )
}

const day = (date: string) =>
  document.querySelector<HTMLElement>(`[data-slot="calendar-day"][data-value="${date}"]`)!

test("arrow keys move across days and Enter picks a stay", async () => {
  const onValueChange = vi.fn()
  render(<Slip42 onValueChange={onValueChange} />)
  expect(screen.getByRole("grid", { name: "February 2027" })).toBeInTheDocument()
  expect(screen.getByRole("heading", { level: 2, name: "February 2027, Slip 42" })).toBeInTheDocument()
  const user = userEvent.setup()
  await act(async () => day("2027-02-11").focus())
  await user.keyboard("{ArrowRight}")
  expect(day("2027-02-12")).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  expect(day("2027-02-19")).toHaveFocus()
  await user.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}")
  expect(day("2027-02-16")).toHaveFocus()
  await user.keyboard("{Enter}{ArrowRight}{ArrowRight}{Enter}")
  expect(onValueChange).toHaveBeenLastCalledWith({ start: "2027-02-16", end: "2027-02-18" })
  expect(day("2027-02-17")).toHaveAttribute("data-selected")
  expect(day("2027-02-16")).toHaveTextContent("Your stay")
})

test("booked and repair nights are focusable but can't be picked", async () => {
  const onValueChange = vi.fn()
  render(<Slip42 onValueChange={onValueChange} />)
  const booked = day("2027-02-09")
  expect(booked).toHaveAttribute("aria-disabled", "true")
  expect(booked).toHaveAttribute("data-unavailable")
  expect(booked).toHaveAccessibleName("Tuesday, February 9, 2027, Booked")
  const user = userEvent.setup()
  await user.click(booked)
  await user.click(booked)
  expect(onValueChange).not.toHaveBeenCalled()
  expect(booked).not.toHaveAttribute("data-selected")
})

test("peak nights are marked and named, the first carries the label", () => {
  render(<Slip42 />)
  for (const date of REGATTA_WEEK) expect(day(date)).toHaveAttribute("data-peak")
  expect(day("2027-02-18")).not.toHaveAttribute("data-peak")
  expect(day("2027-02-19")).toHaveTextContent("Regatta week")
  expect(day("2027-02-20")).not.toHaveTextContent("Regatta week")
  expect(day("2027-02-19")).toHaveAccessibleName("Friday, February 19, 2027, $268, Regatta week")
  expect(day("2027-02-15")).toHaveTextContent("$186")
})

test("an agent finds the calendar by name and sets a stay", async () => {
  const onValueChange = vi.fn()
  render(<Slip42 onValueChange={onValueChange} />)
  const entry = agent.snapshot().find((item) => item.component === "calendar" && !item.offPage)
  expect(entry?.label).toBeTruthy()
  const result = await agent.act({
    steps: [{ ref: entry!.label!, action: "setValue", args: [["2027-02-22", "2027-02-24"]] }],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(onValueChange).toHaveBeenLastCalledWith({ start: "2027-02-22", end: "2027-02-24" })
  expect(day("2027-02-23")).toHaveAttribute("data-selected")
})
