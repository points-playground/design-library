import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { expect, test } from "vitest"
import { HoverCard } from "./hover-card"

function Owner() {
  return (
    <HoverCard openDelay={0} closeDelay={0} trigger={<a href="/owners/maria-delgado">Maria Delgado</a>}>
      <p>Oak Street Hospitality LLC</p>
    </HoverCard>
  )
}

test("the trigger stays a link", async () => {
  render(<Owner />)
  await act(() => settle())
  const link = screen.getByRole("link", { name: "Maria Delgado" })
  expect(link).toHaveAttribute("href", "/owners/maria-delgado")
  expect(screen.queryByText("Oak Street Hospitality LLC")).not.toBeInTheDocument()
})

test("keyboard focus opens the card and Escape closes it, keeping focus on the link", async () => {
  const user = userEvent.setup()
  render(<Owner />)
  await act(() => settle())
  const link = screen.getByRole("link", { name: "Maria Delgado" })
  await user.tab()
  expect(link).toHaveFocus()
  await act(() => settle())
  const body = await screen.findByText("Oak Street Hospitality LLC")
  const card = body.closest(".pp-hover-card")!
  expect(card).toHaveAttribute("data-open")
  await user.keyboard("{Escape}")
  await act(() => settle())
  expect(link).toHaveFocus()
  expect(screen.queryByText("Oak Street Hospitality LLC")?.closest("[data-open]") ?? null).toBeNull()
})
