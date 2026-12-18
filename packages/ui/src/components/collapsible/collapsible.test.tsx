import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Collapsible } from "./collapsible"

test("Enter and Space toggle the panel and aria-expanded", async () => {
  const user = userEvent.setup()
  const onOpenChange = vi.fn()
  render(
    <Collapsible trigger="Fee breakdown" variant="bordered" onOpenChange={onOpenChange}>
      Buyer fee, 12%
    </Collapsible>,
  )
  const trigger = screen.getByRole("button", { name: "Fee breakdown" })
  expect(trigger).toHaveAttribute("aria-expanded", "false")
  expect(screen.queryByText("Buyer fee, 12%")).not.toBeInTheDocument()
  await user.tab()
  expect(trigger).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByText("Buyer fee, 12%")).toBeVisible()
  expect(onOpenChange).toHaveBeenLastCalledWith(true, expect.anything())
  await user.keyboard(" ")
  expect(trigger).toHaveAttribute("aria-expanded", "false")
  expect(trigger).toHaveFocus()
})

test("starts open and carries its variant", () => {
  const { container } = render(
    <Collapsible trigger="Fee breakdown" defaultOpen>
      Buyer fee, 12%
    </Collapsible>,
  )
  expect(container.firstElementChild).toHaveAttribute("data-variant", "plain")
  expect(screen.getByRole("button", { name: "Fee breakdown" })).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByText("Buyer fee, 12%")).toBeVisible()
})
