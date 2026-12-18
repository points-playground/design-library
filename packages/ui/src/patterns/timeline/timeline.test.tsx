import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { Timeline, TimelineItem } from "./timeline"

function Feed() {
  return (
    <Timeline aria-label="Notes">
      <TimelineItem value="a" time="Dec 16 14:14" dateTime="2026-12-16T14:14" tone="positive" title="Call booked" source="Phone" meta="Dana Ruiz">
        Wants POS quotes.
      </TimelineItem>
      <TimelineItem value="b" time="Dec 14 09:02" dateTime="2026-12-14T09:02" tone="accent" title="Owner matched" />
      <TimelineItem value="c" time="Dec 12 08:15" dateTime="2026-12-12T08:15" title="Filing found" />
    </Timeline>
  )
}

test("is a named list of events with machine-readable times and tones", () => {
  render(<Feed />)
  const list = screen.getByRole("list", { name: "Notes" })
  expect(screen.getAllByRole("listitem")).toHaveLength(3)
  expect(list).toHaveAttribute("data-density", "comfortable")
  expect(screen.getByText("Dec 16 14:14").closest("time")).toHaveAttribute("datetime", "2026-12-16T14:14")
  expect(screen.getByText("Phone")).toHaveClass("pp-timeline-source")
  expect(screen.getByText("Wants POS quotes.")).toBeInTheDocument()
  expect(screen.getAllByRole("listitem")[0]).toHaveAttribute("data-tone", "positive")
  expect(screen.getAllByRole("listitem")[2]).toHaveAttribute("data-tone", "neutral")
})

test("arrow keys move between events from one tab stop", async () => {
  const user = userEvent.setup()
  render(<Feed />)
  const items = screen.getAllByRole("listitem")
  await user.tab()
  expect(items[0]).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  expect(items[1]).toHaveFocus()
  await user.keyboard("{End}")
  expect(items[2]).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  expect(items[2]).toHaveFocus()
})
