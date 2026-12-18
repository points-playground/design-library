import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Slider } from "./slider"

test("a single thumb is named by the label and steps with arrows", async () => {
  const onValueChange = vi.fn()
  render(<Slider label="Search radius" defaultValue={250} min={25} max={500} step={25} onValueChange={onValueChange} />)
  const thumb = screen.getByRole("slider", { name: "Search radius" })
  expect(thumb).toHaveValue("250")
  const user = userEvent.setup()
  await user.tab()
  expect(thumb).toHaveFocus()
  await user.keyboard("{ArrowRight}")
  expect(onValueChange).toHaveBeenLastCalledWith(275)
  await user.keyboard("{ArrowLeft}{ArrowLeft}")
  expect(onValueChange).toHaveBeenLastCalledWith(225)
  await user.keyboard("{End}")
  expect(thumb).toHaveValue("500")
})

test("a range names each thumb and shows the formatted value", async () => {
  const onValueChange = vi.fn()
  render(
    <Slider
      label="Nightly range"
      defaultValue={[148, 268]}
      min={100}
      max={320}
      thumbLabels={["Lowest rate", "Highest rate"]}
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      onValueChange={onValueChange}
    />,
  )
  expect(screen.getByRole("group", { name: "Nightly range" })).toBeInTheDocument()
  const low = screen.getByRole("slider", { name: "Lowest rate" })
  screen.getByRole("slider", { name: "Highest rate" })
  expect(screen.getByText(/\$148.+\$268/)).toBeInTheDocument()
  low.focus()
  await userEvent.setup().keyboard("{ArrowRight}")
  expect(onValueChange).toHaveBeenLastCalledWith([149, 268])
})
