import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "vitest"
import { Button } from "../button/button"
import { Drawer } from "./drawer"
import { OwnerProfile } from "./drawer.demo"

const agent = createAgent()

function Profile() {
  return (
    <Drawer
      title="Maria Delgado"
      description="Owner of Oak Street Hospitality LLC"
      trigger={<Button variant="secondary">Open owner profile</Button>}
    >
      <OwnerProfile />
    </Drawer>
  )
}

test("opens on Enter, shows the owner and returns focus on Escape", async () => {
  const user = userEvent.setup()
  render(<Profile />)
  const trigger = screen.getByRole("button", { name: "Open owner profile" })
  await user.tab()
  await user.keyboard("{Enter}")
  const drawer = await screen.findByRole("dialog", { name: "Maria Delgado" })
  expect(drawer).toHaveClass("pp-drawer")
  expect(drawer).toHaveAttribute("data-side", "right")
  expect(screen.getByText("TABC MB-1184207")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /Call Maria/ })).toBeInTheDocument()
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  expect(trigger).toHaveFocus()
})

test("the close button names itself and closes the drawer", async () => {
  const user = userEvent.setup()
  render(<Profile />)
  await user.click(screen.getByRole("button", { name: "Open owner profile" }))
  await user.click(await screen.findByRole("button", { name: "Close panel" }))
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
})

test("an agent can open the profile and read it", async () => {
  render(<Profile />)
  let result: Awaited<ReturnType<typeof agent.act>> | undefined
  await act(async () => {
    result = await agent.act({ steps: [{ ref: "Open owner profile", action: "press" }] })
  })
  expect(result!.ok, result!.error?.message).toBe(true)
  expect(screen.getByRole("dialog", { name: "Maria Delgado" })).toBeInTheDocument()
  const entry = agent.snapshot().find((item) => item.component === "drawer" && !item.offPage)
  expect(entry?.label).toBe("Maria Delgado")
  expect(String(entry?.text)).toContain("Oak Street Hospitality LLC")
})
