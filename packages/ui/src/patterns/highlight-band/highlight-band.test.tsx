import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { HighlightBand } from "./highlight-band"

test("is a region named by its heading with overlapping content", () => {
  render(
    <HighlightBand title="Fourteen filings landed overnight." description="Each license is traced." overlap={80}>
      <p>New openings</p>
    </HighlightBand>,
  )
  const region = screen.getByRole("region", { name: "Fourteen filings landed overnight." })
  expect(screen.getByRole("heading", { level: 2, name: "Fourteen filings landed overnight." })).toBeInTheDocument()
  expect(region).toHaveAttribute("data-overlapping")
  expect(region.style.getPropertyValue("--pp-band-overlap")).toBe("80px")
  expect(screen.getByText("New openings").closest(".pp-highlight-band-content")).not.toBeNull()
})

test("without children there is no overlap and the heading level can change", () => {
  render(<HighlightBand title="Thirty-eight machines under retail" headingLevel={3} />)
  const region = screen.getByRole("region", { name: "Thirty-eight machines under retail" })
  expect(region).not.toHaveAttribute("data-overlapping")
  expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument()
})
