import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Button } from "./button"

test("presses on Enter and Space and carries its variant", async () => {
  const onClick = vi.fn()
  render(
    <Button variant="cta" onClick={onClick}>
      Lock Slip 42 for $25
    </Button>,
  )
  const button = screen.getByRole("button", { name: "Lock Slip 42 for $25" })
  expect(button).toHaveAttribute("data-slot", "button")
  expect(button).toHaveAttribute("data-variant", "cta")
  expect(button).toHaveClass("pp-button")
  expect(button).not.toHaveAttribute("aria-disabled")
  const user = userEvent.setup()
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard("{Enter}")
  await user.keyboard(" ")
  expect(onClick).toHaveBeenCalledTimes(2)
})

test("stays focusable but inert while disabled", async () => {
  const onClick = vi.fn()
  render(
    <Button disabled focusableWhenDisabled onClick={onClick}>
      Send the settlement
    </Button>,
  )
  const button = screen.getByRole("button", { name: "Send the settlement" })
  expect(button).toHaveAttribute("aria-disabled", "true")
  const user = userEvent.setup()
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(onClick).not.toHaveBeenCalled()
})

test("is pending while its promise runs", async () => {
  let finish = () => {}
  render(
    <Button onClick={() => new Promise<void>((resolve) => (finish = resolve))}>Call Maria</Button>,
  )
  const button = screen.getByRole("button", { name: "Call Maria" })
  await userEvent.setup().click(button)
  expect(button).toHaveAttribute("data-pending")
  await act(async () => finish())
  expect(button).not.toHaveAttribute("data-pending")
})
