import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Checkbox, CheckboxGroupField } from "./checkbox"

test("Space toggles a labelled checkbox", async () => {
  const onCheckedChange = vi.fn()
  render(<Checkbox label="Only verified cells" description="Hides owners still being traced." onCheckedChange={onCheckedChange} />)
  const box = screen.getByRole("checkbox", { name: "Only verified cells" })
  expect(box).toHaveAttribute("aria-checked", "false")
  expect(box).toHaveAccessibleDescription("Hides owners still being traced.")
  const user = userEvent.setup()
  await user.tab()
  await user.keyboard(" ")
  expect(onCheckedChange).toHaveBeenLastCalledWith(true)
  expect(box).toHaveAttribute("aria-checked", "true")
})

test("a group reports its checked values and Space toggles every box", async () => {
  const onValueChange = vi.fn()
  render(
    <CheckboxGroupField
      label="Auction sources"
      items={["GovDeals", "Municibid", "PublicSurplus"]}
      defaultValue={["GovDeals"]}
      onValueChange={onValueChange}
    />,
  )
  expect(screen.getByRole("group", { name: "Auction sources" })).toBeInTheDocument()
  const user = userEvent.setup()
  await user.tab()
  expect(screen.getByRole("checkbox", { name: "GovDeals" })).toHaveFocus()
  await user.keyboard(" ")
  expect(onValueChange).toHaveBeenLastCalledWith([])
  await user.tab()
  await user.keyboard(" ")
  await user.tab()
  await user.keyboard(" ")
  expect(onValueChange).toHaveBeenLastCalledWith(["Municibid", "PublicSurplus"])
  expect(screen.getByRole("checkbox", { name: "PublicSurplus" })).toHaveAttribute("aria-checked", "true")
})
