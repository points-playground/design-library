import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { Switch } from "./switch"

test("Space toggles every switch and each is named by its label", async () => {
  const onPricing = vi.fn()
  const onAlert = vi.fn()
  render(
    <>
      <Switch label="Smart pricing" description="Follows regattas and weather" onCheckedChange={onPricing} defaultChecked />
      <Switch label="Text me under $30,000" onCheckedChange={onAlert} />
    </>,
  )
  const pricing = screen.getByRole("switch", { name: "Smart pricing" })
  const alert = screen.getByRole("switch", { name: "Text me under $30,000" })
  expect(pricing).toHaveAttribute("aria-checked", "true")
  expect(pricing).toHaveAccessibleDescription("Follows regattas and weather")
  expect(alert).toHaveAttribute("aria-checked", "false")
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard(" ")
  expect(onPricing).toHaveBeenLastCalledWith(false)
  expect(pricing).toHaveAttribute("data-unchecked")
  await user.tab()
  expect(alert).toHaveFocus()
  await user.keyboard(" ")
  expect(onAlert).toHaveBeenLastCalledWith(true)
  expect(alert).toHaveAttribute("data-checked")
})

test("stays put when controlled and disabled switches ignore presses", async () => {
  function Controlled() {
    const [on] = useState(false)
    return <Switch label="Locked" checked={on} onCheckedChange={() => {}} />
  }
  render(
    <>
      <Controlled />
      <Switch label="Archived" disabled />
    </>,
  )
  const user = userEvent.setup()
  await user.click(screen.getByRole("switch", { name: "Locked" }))
  expect(screen.getByRole("switch", { name: "Locked" })).toHaveAttribute("aria-checked", "false")
  const archived = screen.getByRole("switch", { name: "Archived" })
  expect(archived).toHaveAttribute("data-disabled")
  await user.click(archived)
  expect(archived).toHaveAttribute("aria-checked", "false")
})
