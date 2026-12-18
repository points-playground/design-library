import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { Badge } from "./badge"

test("renders a plain labelled span with its tone", () => {
  render(
    <Badge tone="positive" shape="pill" dot>
      Owner matched
    </Badge>,
  )
  const badge = screen.getByText("Owner matched")
  expect(badge.tagName).toBe("SPAN")
  expect(badge).toHaveClass("pp-badge")
  expect(badge).toHaveAttribute("data-tone", "positive")
  expect(badge).toHaveAttribute("data-shape", "pill")
  expect(badge).not.toHaveAttribute("role")
  expect(badge.querySelector(".pp-badge-dot")).toHaveAttribute("aria-hidden", "true")
})

test("defaults to a neutral rounded badge without mono", () => {
  render(<Badge>Sold Friday</Badge>)
  const badge = screen.getByText("Sold Friday")
  expect(badge).toHaveAttribute("data-tone", "neutral")
  expect(badge).toHaveAttribute("data-shape", "rounded")
  expect(badge).not.toHaveAttribute("data-mono")
})
