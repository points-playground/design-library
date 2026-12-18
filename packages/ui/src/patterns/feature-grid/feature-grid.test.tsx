import { render, screen, within } from "@testing-library/react"
import { FileSearch } from "lucide-react"
import { expect, test } from "vitest"
import { FeatureGrid } from "./feature-grid"

const ITEMS = [
  { id: "read", title: "We read the filings", description: "Every morning.", icon: FileSearch },
  { id: "match", title: "We find the owner", description: "A named owner." },
]

test("numbered steps are an ordered list with item headings", () => {
  render(<FeatureGrid heading="How it works" items={ITEMS} />)
  expect(screen.getByRole("heading", { level: 2, name: "How it works" })).toBeInTheDocument()
  const list = screen.getByRole("list")
  expect(list.tagName).toBe("OL")
  expect(within(list).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["We read the filings", "We find the owner"])
  expect(screen.getByText("01")).toHaveAttribute("aria-hidden", "true")
})

test("icon markers use an unordered list and set the column count", () => {
  render(<FeatureGrid items={ITEMS} marker="icon" columns={2} />)
  expect(screen.getByRole("list").tagName).toBe("UL")
  expect(document.querySelector(".pp-feature-grid")).toHaveAttribute("data-columns", "2")
  expect(document.querySelectorAll(".pp-feature-grid-icon")).toHaveLength(1)
})
