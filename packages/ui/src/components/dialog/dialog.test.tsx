import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test, vi } from "vitest"
import { Button } from "../button/button"
import { Dialog, DialogClose } from "./dialog"

let approve = false
const agent = createAgent({ allow: (step) => !step.confirm || approve })

function Settlement({ onOpenChange = () => {} }: { onOpenChange?: (open: boolean, value: unknown) => void }) {
  return (
    <Dialog
      title="Send $12,894 to the Hale family?"
      description="Square sales sync by item name."
      trigger={<Button>Send the settlement</Button>}
      onOpenChange={(open, details) => onOpenChange(open, details.returnValue)}
      footer={
        <>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="primary" value="confirm" data-agent-confirm="Pays $12,894 to the Hale family">
            Send it now
          </DialogClose>
        </>
      }
    />
  )
}

test("opens from the keyboard, traps Tab and returns focus on Escape", async () => {
  const user = userEvent.setup()
  render(<Settlement />)
  const trigger = screen.getByRole("button", { name: "Send the settlement" })
  await user.tab()
  expect(trigger).toHaveFocus()
  await user.keyboard("{Enter}")
  const dialog = await screen.findByRole("dialog", { name: "Send $12,894 to the Hale family?" })
  expect(dialog).toHaveClass("pp-dialog")
  expect(dialog).toHaveAttribute("data-size", "md")
  const inside = [
    screen.getByRole("button", { name: "Close dialog" }),
    screen.getByRole("button", { name: "Cancel" }),
    screen.getByRole("button", { name: "Send it now" }),
  ]
  for (let i = 0; i < 5; i++) {
    await user.tab()
    expect(inside).toContain(document.activeElement)
  }
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  expect(trigger).toHaveFocus()
})

test("Cancel and Send each close with their own answer", async () => {
  const user = userEvent.setup()
  const onOpenChange = vi.fn()
  render(<Settlement onOpenChange={onOpenChange} />)
  await user.click(screen.getByRole("button", { name: "Send the settlement" }))
  await user.click(await screen.findByRole("button", { name: "Cancel" }))
  expect(onOpenChange).toHaveBeenLastCalledWith(false, undefined)
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

  await user.click(screen.getByRole("button", { name: "Send the settlement" }))
  await user.click(await screen.findByRole("button", { name: "Send it now" }))
  expect(onOpenChange).toHaveBeenLastCalledWith(false, "confirm")
  expect(screen.getByRole("button", { name: "Send the settlement" })).toHaveFocus()
})

test("an agent needs a person to send the settlement", async () => {
  const user = userEvent.setup()
  render(<Settlement />)
  const send = {
    steps: [
      { ref: "Send the settlement", action: "press" },
      { ref: "Send $12,894 to the Hale family?", action: "press", args: ["Send it now"] },
    ],
  }
  let result: Awaited<ReturnType<typeof agent.act>> | undefined
  await act(async () => {
    result = await agent.act(send)
  })
  expect(result!.ok).toBe(false)
  expect(result!.error?.message).toMatch(/person/i)
  expect(screen.getByRole("dialog")).toBeInTheDocument()
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

  approve = true
  await act(async () => {
    result = await agent.act(send)
  })
  expect(result!.ok, result!.error?.message).toBe(true)
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
})
