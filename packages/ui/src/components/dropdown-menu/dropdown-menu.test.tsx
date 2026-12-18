import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { DropdownMenu } from "./dropdown-menu"

const items = [
  { value: "call", label: "Call the owner" },
  { value: "text", label: "Text the owner" },
  { type: "separator", id: "danger" },
  { value: "archive", label: "Archive filing", destructive: true },
] as const

test("arrow keys move through items and Enter runs one", async () => {
  const user = userEvent.setup()
  const onAction = vi.fn()
  render(<DropdownMenu items={items} triggerAriaLabel="Actions for Casa Brava" onAction={onAction} />)
  const trigger = screen.getByRole("button", { name: "Actions for Casa Brava" })
  await user.tab()
  await user.keyboard("{Enter}")
  const menu = await screen.findByRole("menu")
  expect(menu).toHaveClass("pp-dropdown-menu")
  expect(screen.getByRole("menuitem", { name: "Call the owner" })).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  expect(screen.getByRole("menuitem", { name: "Text the owner" })).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  const archive = screen.getByRole("menuitem", { name: "Archive filing" })
  expect(archive).toHaveFocus()
  expect(archive).toHaveAttribute("data-destructive")
  await user.keyboard("{ArrowUp}{Enter}")
  expect(onAction).toHaveBeenCalledWith("text")
  expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  expect(trigger).toHaveFocus()
})

test("Escape closes without running anything", async () => {
  const user = userEvent.setup()
  const onAction = vi.fn()
  render(<DropdownMenu items={items} triggerLabel="Actions" onAction={onAction} />)
  const trigger = screen.getByRole("button", { name: "Actions" })
  await user.click(trigger)
  await screen.findByRole("menu")
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  expect(onAction).not.toHaveBeenCalled()
  expect(trigger).toHaveFocus()
})
