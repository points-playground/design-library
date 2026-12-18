import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Bell } from "lucide-react"
import { expect, test, vi } from "vitest"
import { IconButton } from "./icon-button"

test("exposes its required name and presses from the keyboard", async () => {
  const onClick = vi.fn()
  render(<IconButton aria-label="Watch Lot 214" icon={Bell} variant="ghost" shape="circle" onClick={onClick} />)
  const button = screen.getByRole("button", { name: "Watch Lot 214" })
  expect(button).toHaveClass("pp-icon-button")
  expect(button).toHaveAttribute("data-variant", "ghost")
  expect(button).toHaveAttribute("data-size", "md")
  expect(button).toHaveAttribute("data-shape", "circle")
  expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
  const user = userEvent.setup()
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard("{Enter}")
  await user.click(button)
  expect(onClick).toHaveBeenCalledTimes(2)
})

test("defaults to secondary and stays focusable but inert while disabled", async () => {
  const onClick = vi.fn()
  render(
    <IconButton aria-label="Close filing" disabled focusableWhenDisabled onClick={onClick}>
      <Bell aria-hidden="true" strokeWidth={1.75} />
    </IconButton>,
  )
  const button = screen.getByRole("button", { name: "Close filing" })
  expect(button).toHaveAttribute("data-variant", "secondary")
  expect(button).toHaveAttribute("aria-disabled", "true")
  await userEvent.setup().click(button)
  expect(onClick).not.toHaveBeenCalled()
})

test("requires an aria-label in its type", () => {
  // @ts-expect-error aria-label is required
  const element = <IconButton icon={Bell} />
  expect(element).toBeTruthy()
})
