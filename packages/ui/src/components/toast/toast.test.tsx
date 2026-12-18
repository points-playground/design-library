import { act, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Toaster, createToaster } from "./toast"

test("shows a titled toast with its tone, action and close button", async () => {
  const toaster = createToaster()
  const onAction = vi.fn()
  render(<Toaster toaster={toaster} />)
  act(() => {
    toaster.success("Slip 42 held until Feb 9", {
      description: "Carla Reyes will text you the gate code.",
      action: { label: "Undo", onAction },
    })
  })
  const toast = await screen.findByText("Slip 42 held until Feb 9")
  const item = toast.closest(".pp-toast") as HTMLElement
  expect(item).toHaveAttribute("data-type", "success")
  expect(within(item).getByText("Carla Reyes will text you the gate code.")).toBeInTheDocument()
  const user = userEvent.setup()
  await user.click(within(item).getByRole("button", { name: "Undo" }))
  expect(onAction).toHaveBeenCalled()
  act(() => {
    toaster.dismiss()
  })
})

test("the close button dismisses the toast", async () => {
  const toaster = createToaster()
  render(<Toaster toaster={toaster} />)
  act(() => {
    toaster("Settlement sent to the Hale family")
  })
  await screen.findByText("Settlement sent to the Hale family")
  await userEvent.setup().click(screen.getByRole("button", { name: "Dismiss notification" }))
  await vi.waitFor(() => expect(screen.queryByText("Settlement sent to the Hale family")).not.toBeInTheDocument())
})
