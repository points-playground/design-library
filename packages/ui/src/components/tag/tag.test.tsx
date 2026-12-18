import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { Tag, TagGroup } from "./tag"

test("removes through its labelled remove button", async () => {
  const onRemove = vi.fn()
  render(<Tag onRemove={onRemove}>Houston</Tag>)
  const remove = screen.getByRole("button", { name: "Remove Houston" })
  expect(remove.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
  await userEvent.setup().click(remove)
  expect(onRemove).toHaveBeenCalledTimes(1)
})

test("removes on Backspace and Delete while focused", async () => {
  const onRemove = vi.fn()
  render(
    <Tag onRemove={onRemove} onClick={() => {}} removeLabel="Austin filter">
      Austin
    </Tag>,
  )
  expect(screen.getByRole("button", { name: "Remove Austin filter" })).toBeInTheDocument()
  const user = userEvent.setup()
  await user.tab()
  expect(screen.getByRole("button", { name: "Austin" })).toHaveFocus()
  await user.keyboard("{Backspace}")
  await user.tab()
  await user.keyboard("{Delete}")
  expect(onRemove).toHaveBeenCalledTimes(2)
})

test("does not remove while disabled", async () => {
  const onRemove = vi.fn()
  render(
    <Tag onRemove={onRemove} disabled>
      Houston
    </Tag>,
  )
  await userEvent.setup().click(screen.getByRole("button", { name: "Remove Houston" }))
  expect(onRemove).not.toHaveBeenCalled()
})

test("toggles aria-pressed when selectable", async () => {
  function Filter() {
    const [on, setOn] = useState(false)
    return (
      <Tag selected={on} onClick={() => setOn(!on)}>
        Filed this week
      </Tag>
    )
  }
  render(<Filter />)
  const toggle = screen.getByRole("button", { name: "Filed this week" })
  expect(toggle).toHaveAttribute("aria-pressed", "false")
  const user = userEvent.setup()
  await user.click(toggle)
  expect(toggle).toHaveAttribute("aria-pressed", "true")
  expect(toggle.closest(".pp-tag")).toHaveAttribute("data-selected")
  toggle.focus()
  await user.keyboard(" ")
  expect(toggle).toHaveAttribute("aria-pressed", "false")
})

test("a static tag has no button and TagGroup is a named list", () => {
  render(
    <TagGroup aria-label="Cities in this search">
      <Tag>Austin</Tag>
      <Tag>Houston</Tag>
    </TagGroup>,
  )
  const list = screen.getByRole("list", { name: "Cities in this search" })
  expect(list.tagName).toBe("UL")
  expect(screen.getAllByRole("listitem")).toHaveLength(2)
  expect(screen.queryByRole("button")).toBeNull()
})
