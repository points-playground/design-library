import { render, screen, within } from "@testing-library/react"
import { expect, test } from "vitest"
import { SmsAlertCard } from "./sms-alert-card"
import { DealAlert, FILING_ROWS } from "./sms-alert-card.demo"

test("is an article named by its sender with every row listed", () => {
  render(<SmsAlertCard sender="Your 7 AM text, Wednesday" time="7:02 AM PT" rows={FILING_ROWS} />)
  const card = screen.getByRole("article", { name: "Your 7 AM text, Wednesday" })
  expect(within(card).getByText("7:02 AM PT")).toBeInTheDocument()
  const items = within(card).getAllByRole("listitem")
  expect(items).toHaveLength(3)
  expect(items[0]).toHaveAttribute("data-highlighted")
  expect(items[1]).not.toHaveAttribute("data-highlighted")
  expect(within(items[0]).getByText("Casa Brava")).toBeInTheDocument()
  expect(within(items[0]).getByText("(512) 555-0143")).toBeInTheDocument()
  expect(within(items[2]).getByText("Owner matched")).toBeInTheDocument()
})

test("the deal alert shows its metrics, spread and accent edge", () => {
  render(<DealAlert />)
  const card = screen.getByRole("article", { name: "Text from Iron Sniper" })
  expect(card).toHaveAttribute("data-edge")
  expect(within(card).getByText("All-in with fee").nextElementSibling).toHaveTextContent("$29,150")
  expect(within(card).getByText("+$14,850")).toBeInTheDocument()
  expect(within(card).queryByRole("list")).toBeNull()
})
