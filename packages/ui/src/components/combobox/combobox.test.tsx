import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { expect, test, vi } from "vitest"
import { Combobox } from "./combobox"

const MACHINES = [
  { value: "cat-259d", label: "2019 Cat 259D" },
  { value: "kubota", label: "2016 Kubota SVL75-2" },
  { value: "takeuchi", label: "2021 Takeuchi TL8" },
]

test("filters as you type and chooses with the keyboard", async () => {
  const onValueChange = vi.fn()
  render(<Combobox label="Machine model" items={MACHINES} onValueChange={onValueChange} emptyText="No machine by that name" />)
  const input = screen.getByRole("combobox", { name: "Machine model" })
  expect(input).toHaveAttribute("aria-expanded", "false")
  const user = userEvent.setup()
  await user.click(input)
  await user.keyboard("kub")
  await act(() => settle())
  expect(input).toHaveAttribute("aria-expanded", "true")
  expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["2016 Kubota SVL75-2"])
  await user.keyboard("{ArrowDown}{Enter}")
  await act(() => settle())
  expect(onValueChange).toHaveBeenLastCalledWith("kubota")
  expect(input).toHaveValue("2016 Kubota SVL75-2")
})

test("shows the empty text when nothing matches and names its trigger", async () => {
  render(<Combobox label="Machine model" items={MACHINES} emptyText="No machine by that name" />)
  expect(screen.getByRole("button", { name: "Show Machine model options" })).toBeInTheDocument()
  const user = userEvent.setup()
  await user.click(screen.getByRole("combobox", { name: "Machine model" }))
  await user.keyboard("zzz")
  await act(() => settle())
  expect(screen.getByText("No machine by that name")).toBeInTheDocument()
  await user.keyboard("{Escape}")
  await act(() => settle())
  expect(screen.getByRole("combobox", { name: "Machine model" })).toHaveAttribute("aria-expanded", "false")
})
