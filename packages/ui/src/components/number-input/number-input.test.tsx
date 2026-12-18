import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { NumberInput } from "./number-input"

test("steps with arrow keys and the named buttons, clamped to its bounds", async () => {
  const onValueChange = vi.fn()
  render(<NumberInput label="Nights" defaultValue={3} min={1} max={4} onValueChange={onValueChange} />)
  const input = screen.getByRole("textbox", { name: "Nights" })
  const user = userEvent.setup()
  await user.click(input)
  await user.keyboard("{ArrowUp}")
  expect(onValueChange).toHaveBeenLastCalledWith(4)
  expect(input).toHaveValue("4")
  const increase = screen.getByRole("button", { name: "Increase Nights" })
  expect(increase).toHaveAttribute("data-disabled")
  await user.keyboard("{ArrowDown}{ArrowDown}")
  expect(input).toHaveValue("2")
  await user.click(screen.getByRole("button", { name: "Decrease Nights" }))
  expect(input).toHaveValue("1")
  expect(screen.getByRole("button", { name: "Decrease Nights" })).toHaveAttribute("data-disabled")
})

test("formats currency and follows a controlled value", async () => {
  function Controlled() {
    const [value, setValue] = useState<number | null>(30000)
    return (
      <>
        <NumberInput
          label="Max all-in price"
          value={value}
          onValueChange={setValue}
          step={500}
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        />
        <output data-testid="price">{value}</output>
      </>
    )
  }
  render(<Controlled />)
  const input = screen.getByRole("textbox", { name: "Max all-in price" })
  expect(input).toHaveValue("$30,000")
  await userEvent.setup().click(screen.getByRole("button", { name: "Increase Max all-in price" }))
  expect(screen.getByTestId("price")).toHaveTextContent("30500")
  expect(input).toHaveValue("$30,500")
})
