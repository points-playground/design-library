import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { Accordion } from "./accordion"

const items = [
  { value: "metros", title: "How many metros can I watch?", content: "Austin and Houston are live today." },
  { value: "timing", title: "When does the 7 AM text arrive?", content: "By 7 AM Central." },
]

test("Enter and Space toggle sections inside real headings", async () => {
  const user = userEvent.setup()
  render(<Accordion aria-label="Pricing questions" items={items} />)
  const metros = screen.getByRole("button", { name: "How many metros can I watch?" })
  const timing = screen.getByRole("button", { name: "When does the 7 AM text arrive?" })
  expect(screen.getByRole("heading", { level: 3, name: "How many metros can I watch?" })).toBeInTheDocument()
  expect(metros).toHaveAttribute("aria-expanded", "false")
  await user.tab()
  expect(metros).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(metros).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByText("Austin and Houston are live today.")).toBeVisible()
  await user.tab()
  expect(timing).toHaveFocus()
  await user.keyboard(" ")
  expect(timing).toHaveAttribute("aria-expanded", "true")
  expect(metros).toHaveAttribute("aria-expanded", "false")
  await user.keyboard(" ")
  expect(timing).toHaveAttribute("aria-expanded", "false")
})

test("multiple keeps several sections open", async () => {
  const user = userEvent.setup()
  render(<Accordion aria-label="Pricing questions" multiple defaultValue={["metros"]} items={items} headingLevel={2} />)
  await user.click(screen.getByRole("button", { name: "When does the 7 AM text arrive?" }))
  expect(screen.getByRole("button", { name: "How many metros can I watch?" })).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByRole("button", { name: "When does the 7 AM text arrive?" })).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByRole("heading", { level: 2, name: "When does the 7 AM text arrive?" })).toBeInTheDocument()
})
