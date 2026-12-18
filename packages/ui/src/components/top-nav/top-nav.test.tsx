import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { TopNav } from "./top-nav"

const LINKS = [
  { value: "feed", label: "Feed" },
  { value: "owners", label: "Owners" },
  { value: "metros", label: "Metros" },
]

test("marks the active section and moves it on press", async () => {
  const onValueChange = vi.fn()
  render(<TopNav layout="underline" brand="Opening Radar" links={LINKS} onValueChange={onValueChange} />)
  const nav = screen.getByRole("navigation", { name: "Opening Radar sections" })
  expect(nav.closest("header")).toHaveAttribute("data-layout", "underline")
  expect(screen.getByRole("button", { name: "Feed" })).toHaveAttribute("aria-current", "page")
  expect(screen.getByRole("button", { name: "Owners" })).not.toHaveAttribute("aria-current")
  const user = userEvent.setup()
  await user.tab()
  await user.tab()
  expect(screen.getByRole("button", { name: "Owners" })).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(onValueChange).toHaveBeenCalledWith("owners")
  expect(screen.getByRole("button", { name: "Owners" })).toHaveAttribute("aria-current", "page")
  expect(screen.getByRole("button", { name: "Feed" })).not.toHaveAttribute("aria-current")
})

test("the search pill names its segments and orb", async () => {
  const onSearch = vi.fn()
  render(
    <TopNav
      layout="search-pill"
      brand="Slipmap"
      links={[]}
      search={{
        label: "Search slips",
        onSearch,
        segments: [
          { label: "Marina", value: "Pilot House, Key Largo" },
          { label: "Dates", value: "Feb 16 to 19" },
        ],
      }}
    />,
  )
  expect(document.querySelector("search")).toHaveAttribute("aria-label", "Search slips")
  expect(screen.getByRole("button", { name: "Marina Pilot House, Key Largo" })).toBeInTheDocument()
  expect(screen.queryByRole("navigation")).toBeNull()
  await userEvent.setup().click(screen.getByRole("button", { name: "Search slips" }))
  expect(onSearch).toHaveBeenCalledTimes(1)
})

test("the masthead centers the wordmark between rules and follows a controlled value", () => {
  render(
    <TopNav
      layout="masthead"
      brand="Estate Comp"
      links={[...LINKS, { value: "sold", label: "Sold this week" }]}
      value="sold"
      meta={<span>Sale 214 at 88 Oak St, Columbus, Ohio</span>}
    />,
  )
  expect(screen.getByText("Estate Comp")).toHaveClass("pp-topnav-wordmark")
  expect(screen.getByRole("button", { name: "Sold this week" })).toHaveAttribute("aria-current", "page")
  expect(document.querySelector('[data-variant="double"]')).toBeInTheDocument()
})
