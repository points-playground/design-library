import { render, screen, within } from "@testing-library/react"
import { expect, test } from "vitest"
import { Badge } from "../../components/badge/badge"
import { PlanCard, PricingCard } from "./plan-card"

test("renders the plan as a heading, price, and a real feature list", () => {
  const { container } = render(
    <PlanCard
      name="Austin Pro"
      price="$149"
      period="a month"
      description="Every restaurant filing in Austin."
      features={["TABC filings daily", "Owner name and phone"]}
      action={<button type="button">Start a free week</button>}
      footnote="Cancel before day 7 and pay nothing."
      badge={<Badge tone="highlight">Most teams</Badge>}
      featured
    />,
  )
  const root = container.firstElementChild!
  expect(root).toHaveClass("pp-card", "pp-plan-card")
  expect(root).toHaveAttribute("data-featured")
  expect(screen.getByRole("heading", { level: 3, name: "Austin Pro" })).toBeInTheDocument()
  expect(screen.getByText("$149")).toHaveClass("pp-plan-card-amount")
  expect(screen.getByText("a month")).toHaveClass("pp-plan-card-period")
  const list = screen.getByRole("list")
  const items = within(list).getAllByRole("listitem")
  expect(items).toHaveLength(2)
  expect(items[0].querySelector("svg")).toHaveAttribute("aria-hidden", "true")
  expect(screen.getByText("Most teams")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Start a free week" })).toBeInTheDocument()
  expect(screen.getByText("Cancel before day 7 and pay nothing.")).toBeInTheDocument()
})

test("PricingCard is an alias that accepts cadence and a heading level", () => {
  const { container } = render(
    <PricingCard name="Per sale" price="$39" cadence="per estate" headingLevel={2} features={["Sold comps"]} />,
  )
  expect(PricingCard).toBe(PlanCard)
  expect(screen.getByRole("heading", { level: 2, name: "Per sale" })).toBeInTheDocument()
  expect(screen.getByText("per estate")).toBeInTheDocument()
  expect(container.firstElementChild).not.toHaveAttribute("data-featured")
})
