import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Pagination } from "./pagination"

test("moves between pages and marks the current one", async () => {
  const onPageChange = vi.fn()
  render(<Pagination aria-label="Lot pages" pageCount={5} defaultPage={1} onPageChange={onPageChange} />)
  expect(screen.getByRole("navigation", { name: "Lot pages" })).toBeInTheDocument()
  const previous = screen.getByRole("button", { name: "Previous" })
  expect(previous).toHaveAttribute("aria-disabled", "true")
  const next = screen.getByRole("button", { name: "Next" })
  expect(next).not.toHaveAttribute("aria-disabled")
  const user = userEvent.setup()
  await user.click(next)
  expect(onPageChange).toHaveBeenLastCalledWith(2)
  const current = screen.getByRole("button", { name: /2/ })
  expect(current).toHaveAttribute("aria-current", "page")
  next.focus()
  await user.keyboard("{Enter}")
  expect(onPageChange).toHaveBeenLastCalledWith(3)
})

test("stops at the last page", async () => {
  const onPageChange = vi.fn()
  render(<Pagination aria-label="Lot pages" pageCount={3} page={3} onPageChange={onPageChange} />)
  const next = screen.getByRole("button", { name: "Next" })
  expect(next).toHaveAttribute("aria-disabled", "true")
  await userEvent.setup().click(next)
  expect(onPageChange).not.toHaveBeenCalled()
})
