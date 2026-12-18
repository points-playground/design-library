import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Button } from "../button/button"
import { AlertDialog } from "./alert-dialog"

function Remove({ onConfirm, onOpenChange }: { onConfirm?: () => void | Promise<void>; onOpenChange?: (open: boolean) => void }) {
  return (
    <AlertDialog
      title="Remove lot 42 from the Hale sale?"
      description="The lot comes off the catalog and its two bids are voided."
      confirmLabel="Remove lot"
      trigger={<Button>Remove lot</Button>}
      onConfirm={onConfirm}
      onOpenChange={onOpenChange}
    />
  )
}

test("opens from the keyboard with focus on Cancel and closes on Escape", async () => {
  const user = userEvent.setup()
  render(<Remove />)
  const trigger = screen.getByRole("button", { name: "Remove lot" })
  await user.tab()
  await user.keyboard("{Enter}")
  const dialog = await screen.findByRole("alertdialog", { name: "Remove lot 42 from the Hale sale?" })
  expect(dialog).toHaveClass("pp-alert-dialog")
  expect(dialog).toHaveAttribute("data-tone", "danger")
  expect(dialog).toHaveAccessibleDescription("The lot comes off the catalog and its two bids are voided.")
  expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus()
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
  expect(trigger).toHaveFocus()
})

test("Cancel closes without confirming", async () => {
  const user = userEvent.setup()
  const onConfirm = vi.fn()
  render(<Remove onConfirm={onConfirm} />)
  await user.click(screen.getByRole("button", { name: "Remove lot" }))
  await user.click(await screen.findByRole("button", { name: "Cancel" }))
  expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
  expect(onConfirm).not.toHaveBeenCalled()
})

test("confirm runs onConfirm, waits for its promise, then closes", async () => {
  const user = userEvent.setup()
  let finish!: () => void
  const onConfirm = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)))
  const onOpenChange = vi.fn()
  render(<Remove onConfirm={onConfirm} onOpenChange={onOpenChange} />)
  await user.click(screen.getByRole("button", { name: "Remove lot" }))
  const dialog = await screen.findByRole("alertdialog")
  const confirm = screen.getAllByRole("button", { name: "Remove lot" }).find((button) => dialog.contains(button))!
  expect(confirm).toHaveAttribute("data-variant", "danger")
  await user.click(confirm)
  expect(onConfirm).toHaveBeenCalledTimes(1)
  expect(screen.getByRole("alertdialog")).toBeInTheDocument()
  finish()
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument())
  expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.objectContaining({ returnValue: "confirm" }))
})
