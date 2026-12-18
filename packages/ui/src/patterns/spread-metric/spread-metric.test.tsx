import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { formatMoney, SpreadMetric } from "./spread-metric"

test("formats a positive spread with a plus sign in a positive pill", () => {
  const { container } = render(<SpreadMetric value={14850} label="Spread over dealer retail" />)
  expect(screen.getByText("+$14,850")).toHaveAttribute("data-tone", "positive")
  expect(container.textContent).toBe("Spread over dealer retail: +$14,850")
})

test("formats a loss with a minus sign and neutral tone", () => {
  render(<SpreadMetric value={-2100} variant="inline" />)
  const metric = screen.getByText("−$2,100")
  expect(metric).toHaveAttribute("data-tone", "negative")
  expect(formatMoney(0, { signed: true })).toBe("$0")
})

test("large variant shows the price and its delta pill", () => {
  render(<SpreadMetric variant="large" value={950} delta={700} suffix="vs estimate" />)
  expect(screen.getByText("$950")).toHaveClass("pp-spread-metric-amount")
  expect(screen.getByText("+$700 vs estimate")).toHaveAttribute("data-tone", "positive")
})

test("can drop the plus sign", () => {
  render(<SpreadMetric value={44000} signed={false} />)
  expect(screen.getByText("$44,000")).toBeInTheDocument()
})
