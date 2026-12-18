import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { SegmentedControl } from "./segmented-control"

const agent = createAgent()

test("arrows move and check options, Tab enters on the checked one", async () => {
  const onValueChange = vi.fn()
  render(
    <SegmentedControl
      aria-label="Sections"
      items={["Deals", "Watchlists", { value: "dealers", label: "Dealers" }]}
      defaultValue="Deals"
      onValueChange={onValueChange}
    />,
  )
  const group = screen.getByRole("radiogroup", { name: "Sections" })
  expect(group).toHaveAttribute("data-tone", "light")
  const user = userEvent.setup()
  await user.tab()
  expect(screen.getByRole("radio", { name: "Deals" })).toHaveFocus()
  await user.keyboard("{ArrowRight}")
  expect(screen.getByRole("radio", { name: "Watchlists" })).toHaveFocus()
  expect(screen.getByRole("radio", { name: "Watchlists" })).toHaveAttribute("aria-checked", "true")
  expect(onValueChange).toHaveBeenLastCalledWith("Watchlists")
  await user.keyboard("{ArrowRight}")
  expect(onValueChange).toHaveBeenLastCalledWith("dealers")
  await user.keyboard("{ArrowLeft}")
  expect(onValueChange).toHaveBeenLastCalledWith("Watchlists")
})

test("follows a controlled value and an agent can set it", async () => {
  function Controlled() {
    const [value, setValue] = useState("Month")
    return (
      <>
        <SegmentedControl aria-label="Calendar view" items={["Month", "Season"]} value={value} onValueChange={setValue} />
        <output>{value}</output>
      </>
    )
  }
  render(<Controlled />)
  const entry = agent.snapshot().find((item) => item.label === "Calendar view" && !item.offPage)
  expect(entry?.actions).toContain("setValue")
  const result = await agent.act({ steps: [{ ref: "Calendar view", action: "setValue", args: ["Season"] }] })
  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByText("Season", { selector: "output" })).toBeInTheDocument()
  expect(screen.getByRole("radio", { name: "Season" })).toHaveAttribute("aria-checked", "true")
})
