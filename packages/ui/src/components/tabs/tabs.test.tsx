import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { Tabs } from "./tabs"

const ITEMS = [
  { value: "furniture", label: "Furniture", content: "Danish teak credenza" },
  { value: "glass", label: "Glass and Pyrex", content: "Pyrex Butterprint" },
  { value: "art", label: "Art and frames", content: "Ohio River landscape" },
]

test("arrows, Home and End select tabs and show their panel", async () => {
  const onValueChange = vi.fn()
  render(<Tabs aria-label="Lot categories" items={ITEMS} defaultValue="furniture" onValueChange={onValueChange} />)
  expect(screen.getByRole("tablist", { name: "Lot categories" })).toBeInTheDocument()
  const user = userEvent.setup()
  await user.tab()
  expect(screen.getByRole("tab", { name: "Furniture" })).toHaveFocus()
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Danish teak credenza")
  await user.keyboard("{ArrowRight}")
  expect(screen.getByRole("tab", { name: "Glass and Pyrex" })).toHaveAttribute("aria-selected", "true")
  expect(onValueChange).toHaveBeenLastCalledWith("glass")
  await user.keyboard("{End}")
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Ohio River landscape")
  await user.keyboard("{Home}")
  expect(onValueChange).toHaveBeenLastCalledWith("furniture")
  expect(screen.getByRole("tab", { name: "Art and frames" })).toHaveAttribute("aria-selected", "false")
})

test("follows a controlled value", async () => {
  function Controlled() {
    const [value, setValue] = useState("art")
    return <Tabs aria-label="Lot categories" items={ITEMS} value={value} onValueChange={setValue} variant="pill" />
  }
  render(<Controlled />)
  expect(screen.getByRole("tab", { name: "Art and frames" })).toHaveAttribute("aria-selected", "true")
  await userEvent.setup().click(screen.getByRole("tab", { name: "Furniture" }))
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Danish teak credenza")
})
