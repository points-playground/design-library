import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { settle } from "@ui-sdk/core/testing"
import { expect, test, vi } from "vitest"
import { CommandPalette } from "./command-palette"

const agent = createAgent()

const COMMANDS = [
  { value: "casa-brava", label: "Casa Brava, Maria Delgado", group: "Austin filings" },
  { value: "cat-259d", label: "2019 Cat 259D, GovDeals", group: "Deal desk" },
  { value: "slip-42", label: "Slip 42, center pier east", group: "Marinas" },
]

test("Control and K opens it, Enter runs a command, focus returns to the trigger", async () => {
  const onAction = vi.fn()
  const onSelect = vi.fn()
  render(
    <CommandPalette
      commands={[...COMMANDS.slice(0, 2), { ...COMMANDS[2], onSelect }]}
      onAction={onAction}
    />,
  )
  const trigger = screen.getByRole("button", { name: /Search components/ })
  expect(trigger).toHaveAttribute("aria-keyshortcuts")
  const user = userEvent.setup()
  trigger.focus()
  await user.keyboard("{Control>}k{/Control}")
  await act(() => settle())
  const dialog = await screen.findByRole("dialog", { name: "Search components" })
  expect(dialog).toBeInTheDocument()
  const input = screen.getByRole("combobox", { name: "Search components" })
  expect(input).toHaveFocus()
  await user.type(input, "slip")
  await user.keyboard("{Enter}")
  expect(onAction).toHaveBeenCalledWith("slip-42")
  expect(onSelect).toHaveBeenCalledTimes(1)
  await act(() => settle())
  expect(screen.queryByRole("dialog")).toBeNull()
  expect(trigger).toHaveFocus()
})

test("Escape closes it and returns focus; a search with no match shows the empty text", async () => {
  render(<CommandPalette commands={COMMANDS} emptyText="Nothing matches that search." />)
  const trigger = screen.getByRole("button", { name: /Search components/ })
  const user = userEvent.setup()
  await user.click(trigger)
  await act(() => settle())
  const input = await screen.findByRole("combobox", { name: "Search components" })
  await user.type(input, "zzzz")
  expect(screen.getByText("Nothing matches that search.")).toHaveAttribute("data-empty")
  await user.keyboard("{Escape}")
  await user.keyboard("{Escape}")
  await act(() => settle())
  expect(screen.queryByRole("dialog")).toBeNull()
  expect(trigger).toHaveFocus()
})

test("an agent can open the palette and run a command by name", async () => {
  const onAction = vi.fn()
  render(<CommandPalette commands={COMMANDS} onAction={onAction} />)
  const before = agent.snapshot().find((entry) => entry.component === "dialog" && !entry.offPage)
  expect(before).toMatchObject({ label: "Search components", open: false })
  const opened = await agent.act({ steps: [{ ref: "Search components", action: "press" }] })
  expect(opened.ok, opened.error?.message).toBe(true)
  await act(() => settle())
  const command = agent.snapshot().find((entry) => entry.component === "command" && !entry.offPage)
  expect(command?.actions).toContain("run")
  const value = command?.items?.find((item) => item.label === "2019 Cat 259D, GovDeals")?.value
  const result = await agent.act({ steps: [{ ref: command!.ref, action: "run", args: [value] }] })
  expect(result.ok, result.error?.message).toBe(true)
  await act(() => settle())
  expect(onAction).toHaveBeenCalledWith("cat-259d")
  expect(screen.queryByRole("dialog")).toBeNull()
})
