import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { SearchX } from "lucide-react"
import { expect, test, vi } from "vitest"
import { Button } from "../../components/button/button"
import { EmptyState } from "./empty-state"

test("names itself by its title and offers its action", async () => {
  const clear = vi.fn()
  render(
    <EmptyState
      icon={SearchX}
      title="No filings match these filters"
      description="Clear the Houston filter to see all 14 openings."
      action={
        <Button variant="secondary" onClick={clear}>
          Clear filters
        </Button>
      }
    />,
  )
  const region = screen.getByRole("region", { name: "No filings match these filters" })
  expect(region).toHaveAttribute("data-tone", "plain")
  expect(region.querySelector(".pp-empty-state-icon")).toHaveAttribute("aria-hidden", "true")
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard("{Enter}")
  expect(clear).toHaveBeenCalledOnce()
})

test("renders without icon or action", () => {
  render(<EmptyState title="No lots yet" tone="muted" />)
  expect(screen.getByRole("region", { name: "No lots yet" })).toHaveAttribute("data-tone", "muted")
  expect(screen.queryByRole("button")).toBeNull()
})
