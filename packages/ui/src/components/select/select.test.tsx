import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { Select } from "./select"

test("opens from the keyboard, moves with arrows and chooses with Enter", async () => {
  const onValueChange = vi.fn()
  render(<Select label="Metro" items={["Austin", "Houston", "Dallas"]} defaultValue="Austin" onValueChange={onValueChange} />)
  const trigger = screen.getByRole("combobox", { name: "Metro" })
  expect(trigger).toHaveTextContent("Austin")
  expect(trigger).toHaveAttribute("aria-expanded", "false")
  const user = userEvent.setup()
  await user.tab()
  expect(trigger).toHaveFocus()
  await user.keyboard("{ArrowDown}")
  await act(() => settle())
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByRole("listbox")).toBeInTheDocument()
  await user.keyboard("{ArrowDown}{Enter}")
  await act(() => settle())
  expect(onValueChange).toHaveBeenLastCalledWith("Houston")
  expect(trigger).toHaveTextContent("Houston")
  expect(trigger).toHaveFocus()
})

test("shows its placeholder and follows a controlled value from labelled items", async () => {
  function Controlled() {
    const [value, setValue] = useState<string | null>(null)
    return (
      <>
        <Select
          label="Auction source"
          hideLabel
          placeholder="Any source"
          items={[
            { value: "govdeals", label: "GovDeals" },
            { value: "municibid", label: "Municibid" },
          ]}
          value={value}
          onValueChange={setValue}
        />
        <output data-testid="picked">{value ?? "none"}</output>
      </>
    )
  }
  render(<Controlled />)
  const trigger = screen.getByRole("combobox", { name: "Auction source" })
  expect(trigger).toHaveTextContent("Any source")
  const user = userEvent.setup()
  await user.click(trigger)
  await act(() => settle())
  await user.click(screen.getByRole("option", { name: "Municibid" }))
  expect(screen.getByTestId("picked")).toHaveTextContent("municibid")
  expect(trigger).toHaveTextContent("Municibid")
})
