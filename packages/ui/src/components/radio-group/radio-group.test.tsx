import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { RadioGroup } from "./radio-group"

const ITEMS = [
  { value: "7am", label: "Every morning at 7 AM" },
  { value: "instant", label: "As soon as they file" },
  { value: "weekly", label: "Monday digest", disabled: true },
]

test("arrow keys move the checked option and skip disabled ones", async () => {
  const onValueChange = vi.fn()
  render(<RadioGroup label="Text me new filings" items={ITEMS} defaultValue="7am" onValueChange={onValueChange} />)
  expect(screen.getByRole("radiogroup", { name: "Text me new filings" })).toBeInTheDocument()
  const first = screen.getByRole("radio", { name: "Every morning at 7 AM" })
  expect(first).toHaveAttribute("aria-checked", "true")
  const user = userEvent.setup()
  await user.tab()
  expect(first).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  expect(onValueChange).toHaveBeenLastCalledWith("instant")
  expect(screen.getByRole("radio", { name: "As soon as they file" })).toHaveAttribute("aria-checked", "true")
  await user.keyboard("{ArrowDown}")
  expect(screen.getByRole("radio", { name: "Every morning at 7 AM" })).toHaveFocus()
  expect(screen.getByRole("radio", { name: "Monday digest" })).toHaveAttribute("aria-disabled", "true")
})

test("controlled with nothing checked, the first option takes Tab", async () => {
  render(<RadioGroup label="Rate view" items={ITEMS.slice(0, 2)} value={null} onValueChange={() => {}} orientation="horizontal" />)
  const user = userEvent.setup()
  await user.tab()
  expect(screen.getByRole("radio", { name: "Every morning at 7 AM" })).toHaveFocus()
  for (const radio of screen.getAllByRole("radio")) expect(radio).toHaveAttribute("aria-checked", "false")
})
