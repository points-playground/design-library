import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Breadcrumb } from "./breadcrumb"

const items = [
  { label: "Estate sales", href: "/sales" },
  { label: "Texas", href: "/sales/tx" },
  { label: "Travis County", href: "/sales/tx/travis" },
  { label: "Hale family settlement", href: "/sales/hale" },
  { label: "Lot 214: Mid-century walnut sideboard by Lane" },
]

test("is a named nav with an ordered list and marks the current page", () => {
  render(<Breadcrumb items={items} />)
  const nav = screen.getByRole("navigation", { name: "Breadcrumb" })
  const list = within(nav).getByRole("list")
  expect(list.tagName).toBe("OL")
  expect(within(list).getAllByRole("listitem")).toHaveLength(5)
  expect(screen.getByRole("link", { name: "Travis County" })).toHaveAttribute("href", "/sales/tx/travis")
  const current = screen.getByText("Lot 214: Mid-century walnut sideboard by Lane")
  expect(current.closest("[aria-current]")).toHaveAttribute("aria-current", "page")
  expect(current).toHaveAttribute("title", "Lot 214: Mid-century walnut sideboard by Lane")
  expect(screen.queryByRole("link", { name: /Lot 214/ })).toBeNull()
  expect(nav.querySelectorAll("svg[aria-hidden='true']")).toHaveLength(4)
})

test("takes a custom name and runs item clicks", async () => {
  const onClick = vi.fn()
  render(<Breadcrumb aria-label="Marina path" items={[{ label: "Key Largo", onClick }, { label: "Slip 42" }]} />)
  expect(screen.getByRole("navigation", { name: "Marina path" })).toBeInTheDocument()
  await userEvent.setup().click(screen.getByRole("button", { name: "Key Largo" }))
  expect(onClick).toHaveBeenCalledTimes(1)
})

test("collapses the middle past maxItems and expands on request", async () => {
  render(<Breadcrumb items={items} maxItems={3} />)
  expect(screen.getAllByRole("listitem")).toHaveLength(4)
  expect(screen.queryByRole("link", { name: "Texas" })).toBeNull()
  expect(screen.getByRole("link", { name: "Estate sales" })).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Hale family settlement" })).toBeInTheDocument()
  const more = screen.getByRole("button", { name: "Show 2 more levels" })
  const user = userEvent.setup()
  more.focus()
  await user.keyboard("{Enter}")
  expect(screen.getAllByRole("listitem")).toHaveLength(5)
  expect(screen.queryByRole("button", { name: /more levels/ })).toBeNull()
  expect(screen.getByRole("link", { name: "Texas" })).toHaveFocus()
})
