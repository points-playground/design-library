import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { TextAreaField } from "./text-area-field"

test("labels the textarea and reports each change, Enter adding a line", async () => {
  const onValueChange = vi.fn()
  render(<TextAreaField label="Dana's note" description="Visible to the Austin desk." onValueChange={onValueChange} />)
  const area = screen.getByRole("textbox", { name: "Dana's note" })
  expect(area.tagName).toBe("TEXTAREA")
  expect(area).toHaveAttribute("rows", "4")
  expect(area).toHaveAccessibleDescription("Visible to the Austin desk.")
  const user = userEvent.setup()
  await user.click(area)
  await user.keyboard("Lease{Enter}signed")
  expect(onValueChange).toHaveBeenLastCalledWith("Lease\nsigned")
})

test("marks an error as invalid and disabled as disabled", () => {
  render(<TextAreaField label="Gate code" error="Required" disabled />)
  const area = screen.getByRole("textbox", { name: "Gate code" })
  expect(area).toHaveAttribute("aria-invalid", "true")
  expect(area).toBeDisabled()
})
