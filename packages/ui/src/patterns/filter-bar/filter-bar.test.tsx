import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { FilterBar } from "./filter-bar"

const agent = createAgent()

const facets = [
  { value: "track-loaders", label: "Track loaders", count: 14 },
  { value: "under-3500", label: "Under 3,500 hrs" },
  { value: "closing-48", label: "Closing in 48 hours" },
]

const chip = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}`) })

test("names the group and exposes pressed state on every chip", () => {
  render(<FilterBar aria-label="Deal filters" facets={facets} defaultValue={["under-3500"]} />)
  expect(screen.getByRole("group", { name: "Deal filters" })).toBeInTheDocument()
  expect(screen.getByRole("toolbar")).toBeInTheDocument()
  expect(chip("Track loaders")).toHaveAttribute("aria-pressed", "false")
  expect(chip("Track loaders")).not.toHaveAttribute("data-pressed")
  expect(chip("Under 3,500 hrs")).toHaveAttribute("aria-pressed", "true")
  expect(chip("Under 3,500 hrs")).toHaveAttribute("data-pressed")
  expect(screen.getByRole("button", { name: "Clear all" })).toBeInTheDocument()
})

test("has one tab stop and arrows move both ways", async () => {
  render(<FilterBar aria-label="Deal filters" facets={facets} />)
  const tabbable = screen.getAllByRole("button").filter((el) => el.getAttribute("tabindex") === "0")
  expect(tabbable).toHaveLength(1)
  const user = userEvent.setup()
  await user.tab()
  expect(chip("Track loaders")).toHaveFocus()
  await user.keyboard("{ArrowRight}")
  expect(chip("Under 3,500 hrs")).toHaveFocus()
  await user.keyboard("{ArrowRight}")
  expect(chip("Closing in 48 hours")).toHaveFocus()
  await user.keyboard("{ArrowLeft}")
  expect(chip("Under 3,500 hrs")).toHaveFocus()
  await user.keyboard("{End}")
  expect(chip("Closing in 48 hours")).toHaveFocus()
  await user.keyboard("{Home}")
  expect(chip("Track loaders")).toHaveFocus()
  expect(chip("Track loaders")).toHaveAttribute("tabindex", "0")
  expect(chip("Closing in 48 hours")).toHaveAttribute("tabindex", "-1")
  expect(screen.queryByRole("button", { name: "Clear all" })).not.toBeInTheDocument()
})

test("Space and Enter toggle, uncontrolled", async () => {
  const onValueChange = vi.fn()
  render(<FilterBar aria-label="Deal filters" facets={facets} onValueChange={onValueChange} />)
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard(" ")
  expect(chip("Track loaders")).toHaveAttribute("aria-pressed", "true")
  await user.keyboard("{ArrowRight}{Enter}")
  expect(chip("Under 3,500 hrs")).toHaveAttribute("aria-pressed", "true")
  expect(onValueChange).toHaveBeenLastCalledWith(
    ["track-loaders", "under-3500"],
    expect.objectContaining({ reason: "item-press" }),
  )
  await user.keyboard(" ")
  expect(chip("Under 3,500 hrs")).toHaveAttribute("aria-pressed", "false")
})

test("controlled value follows the app", async () => {
  function Controlled() {
    const [value, setValue] = useState<string[]>(["closing-48"])
    return (
      <>
        <FilterBar aria-label="Deal filters" facets={facets} value={value} onValueChange={setValue} />
        <output>{value.join(",")}</output>
      </>
    )
  }
  render(<Controlled />)
  await userEvent.setup().click(chip("Track loaders"))
  expect(screen.getByRole("status")).toHaveTextContent("closing-48,track-loaders")
})

test("ignores a change the app cancels", async () => {
  render(
    <FilterBar
      aria-label="Deal filters"
      facets={facets}
      onValueChange={(_value, details) => details.cancel()}
    />,
  )
  await userEvent.setup().click(chip("Track loaders"))
  expect(chip("Track loaders")).toHaveAttribute("aria-pressed", "false")
})

test("Clear all empties the filters and sends focus to the first chip", async () => {
  render(<FilterBar aria-label="Deal filters" facets={facets} defaultValue={["closing-48"]} />)
  const user = userEvent.setup()
  await user.tab()
  await user.tab()
  const clear = screen.getByRole("button", { name: "Clear all" })
  expect(clear).toHaveFocus()
  await user.keyboard("{Enter}")
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)))
  expect(screen.queryByRole("button", { name: "Clear all" })).not.toBeInTheDocument()
  expect(chip("Closing in 48 hours")).toHaveAttribute("aria-pressed", "false")
  expect(chip("Track loaders")).toHaveFocus()
})

test("an agent can read and change the filters", async () => {
  render(<FilterBar aria-label="Deal filters" facets={facets} />)
  const entries = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  const bar = entries.find((entry) => entry.component === "filter-bar")
  expect(bar?.label).toBe("Deal filters")
  expect(bar?.actions).toEqual(expect.arrayContaining(["toggle", "setValue", "clear"]))

  const toggled = await agent.act({ steps: [{ ref: "Deal filters", action: "toggle", args: ["closing-48"] }] })
  expect(toggled.ok, toggled.error?.message).toBe(true)
  expect(chip("Closing in 48 hours")).toHaveAttribute("aria-pressed", "true")

  const set = await agent.act({
    steps: [{ ref: "Deal filters", action: "setValue", args: [["track-loaders", "under-3500"]] }],
  })
  expect(set.ok, set.error?.message).toBe(true)
  expect(chip("Track loaders")).toHaveAttribute("aria-pressed", "true")
  expect(chip("Closing in 48 hours")).toHaveAttribute("aria-pressed", "false")

  const wrong = await agent.act({ steps: [{ ref: "Deal filters", action: "toggle", args: ["excavators"] }] })
  expect(wrong.ok).toBe(false)
  expect(wrong.error?.message).toContain("Track loaders")

  const cleared = await agent.act({ steps: [{ ref: "Deal filters", action: "clear" }] })
  expect(cleared.ok, cleared.error?.message).toBe(true)
  expect(chip("Track loaders")).toHaveAttribute("aria-pressed", "false")
})

test("a visible label names the group and trailing controls share the row", () => {
  render(
    <FilterBar
      label="Metro"
      facets={facets}
      trailing={<button type="button">Sort by spread</button>}
    />,
  )
  expect(screen.getByRole("group", { name: "Metro" })).toBeInTheDocument()
  expect(screen.getByText("Metro")).toBeVisible()
  expect(screen.getByRole("button", { name: "Sort by spread" }).closest(".pp-filter-bar")).not.toBeNull()
})
