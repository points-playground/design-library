import { act, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { Button } from "../components/button/button"
import { getLibraryAgent, scopedSnapshot } from "./agent"

test("scopes a snapshot to one region and acts inside it", async () => {
  const agent = getLibraryAgent()
  let presses = 0
  render(
    <div>
      <Button>Open settings</Button>
      <section aria-label="Live canvas" data-testid="canvas">
        <Button onClick={() => void presses++}>Export CSV</Button>
      </section>
    </div>,
  )
  const canvas = screen.getByTestId("canvas")
  const scoped = scopedSnapshot(agent, canvas)
  expect(scoped.map((entry) => entry.label)).toEqual(["Export CSV"])
  expect(canvas).not.toHaveAttribute("data-agent-hidden")
  expect(agent.snapshot().map((entry) => entry.label)).toEqual(expect.arrayContaining(["Open settings", "Export CSV"]))

  let result: Awaited<ReturnType<typeof agent.act>> | undefined
  await act(async () => {
    result = await agent.act({ steps: [{ ref: scoped[0].ref, action: "press" }] })
  })
  expect(result?.ok, result?.error?.message).toBe(true)
  expect(presses).toBe(1)
})

test("refuses steps marked for a person by default", async () => {
  const agent = getLibraryAgent()
  render(<Button data-agent-confirm="Sends the settlement to the Hale family">Send the settlement</Button>)
  let result: Awaited<ReturnType<typeof agent.act>> | undefined
  await act(async () => {
    result = await agent.act({ steps: [{ ref: "Send the settlement", action: "press" }] })
  })
  expect(result?.ok).toBe(false)
})
