import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { ProgressBar } from "./progress-bar"

test("is a named progressbar with its value", () => {
  render(<ProgressBar label="Family share" value={70} max={100} showValue />)
  const bar = screen.getByRole("progressbar", { name: "Family share" })
  expect(bar).toHaveAttribute("aria-valuenow", "70")
  expect(bar).toHaveAttribute("data-tone", "accent")
})

test("uses aria-label when the label is hidden, and goes indeterminate on null", () => {
  render(<ProgressBar label="Uploading photos" hideLabel value={null} tone="inverse" />)
  const bar = screen.getByRole("progressbar", { name: "Uploading photos" })
  expect(bar).not.toHaveAttribute("aria-valuenow")
  expect(bar).toHaveAttribute("data-tone", "inverse")
  expect(screen.queryByText("Uploading photos")).toBeNull()
})
