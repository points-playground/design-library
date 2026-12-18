import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { Button } from "../button/button"
import { Popover } from "./popover"

test("opens beside its trigger, is named by its title and returns focus on Escape", async () => {
  const user = userEvent.setup()
  render(
    <Popover title="All-in with fee" description="Includes the buyer fee" trigger={<Button>$29,150 all-in</Button>}>
      <Button variant="secondary">Set my watchlist</Button>
    </Popover>,
  )
  const trigger = screen.getByRole("button", { name: "$29,150 all-in" })
  expect(trigger).toHaveAttribute("aria-expanded", "false")
  await user.tab()
  await user.keyboard("{Enter}")
  const popover = await screen.findByRole("dialog", { name: "All-in with fee" })
  expect(popover).toHaveClass("pp-popover")
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByRole("button", { name: "Set my watchlist" })).toHaveFocus()
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  expect(trigger).toHaveFocus()
})
