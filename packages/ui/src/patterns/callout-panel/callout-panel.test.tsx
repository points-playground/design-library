import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { CalloutPanel } from "./callout-panel"
import { CalloutExample } from "./callout-panel.demo"

test("is a region named by its title", () => {
  render(
    <CalloutPanel tone="tint" title="Carla Reyes runs the dock office" description="Dockmaster since 2014." />,
  )
  const region = screen.getByRole("region", { name: "Carla Reyes runs the dock office" })
  expect(region).toHaveAttribute("data-tone", "tint")
  expect(region).toHaveClass("pp-callout-panel")
  expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Carla Reyes runs the dock office")
})

test("the settlement panel holds its figure and both actions", () => {
  render(<CalloutExample tone="deep" />)
  const region = screen.getByRole("region", { name: "Paid to the Hale family" })
  expect(region).toHaveAttribute("data-tone", "deep")
  expect(screen.getByText("$12,894")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Send the settlement" })).toHaveAttribute("data-variant", "inverse")
  expect(screen.getByRole("button", { name: "Print Square tags for the next house" })).toBeInTheDocument()
})

test("the booking card offers the coral call to action", () => {
  render(<CalloutExample tone="outline" />)
  expect(screen.getByRole("region", { name: "$186 a night, 3 nights" })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Lock Slip 42 for $25" })).toHaveAttribute("data-variant", "cta")
  expect(screen.getByText("$583")).toBeInTheDocument()
})

test("renders as another element through render", () => {
  render(<CalloutPanel tone="muted" title="Dana's note, Dec 14" render={<aside />} />)
  expect(screen.getByRole("complementary", { name: "Dana's note, Dec 14" })).toBeInTheDocument()
})
