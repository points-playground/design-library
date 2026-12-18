import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { StatGroup, StatTile } from "./stat-group"

const items = [
  { id: "lots", label: "Lots watched", value: "1,284", hint: "Within 120 miles" },
  { id: "spread", label: "Best spread", value: "$14,850", tone: "positive" as const },
]

test("renders one named group holding a single dl of tiles", () => {
  const { container } = render(<StatGroup aria-label="This week near Columbus" items={items} size="lg" onDark />)
  const group = screen.getByRole("group", { name: "This week near Columbus" })
  expect(group).toHaveClass("pp-stat-group")
  expect(group).toHaveAttribute("data-size", "lg")
  expect(group).toHaveAttribute("data-on-dark")
  expect(container.querySelectorAll("dl")).toHaveLength(1)
  const tiles = container.querySelectorAll("dl > div.pp-stat-tile")
  expect(tiles).toHaveLength(2)
  expect(tiles[0].querySelector("dt")).toHaveTextContent("Lots watched")
  expect(tiles[0].querySelectorAll("dd")).toHaveLength(2)
  expect(screen.getByText("$14,850")).toHaveClass("pp-stat-tile-value")
  expect(tiles[1]).toHaveAttribute("data-tone", "positive")
})

test("a standalone tile is its own dl", () => {
  const { container } = render(<StatTile label="Paid to family" value="$12,894" tone="positive" size="sm" />)
  const tile = container.firstElementChild!
  expect(tile.tagName).toBe("DL")
  expect(tile).toHaveAttribute("data-size", "sm")
  expect(screen.getByRole("term")).toHaveTextContent("Paid to family")
  expect(screen.getByRole("definition")).toHaveTextContent("$12,894")
})
