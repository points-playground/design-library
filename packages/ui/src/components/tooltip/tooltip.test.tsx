import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { Download } from "lucide-react"
import { expect, test } from "vitest"
import { Button } from "../button/button"
import { Tooltip } from "./tooltip"

test("names its icon-only trigger and shows on focus", async () => {
  render(
    <Tooltip content="Export CSV" delay={0}>
      <Button variant="secondary">
        <Download aria-hidden="true" />
      </Button>
    </Tooltip>,
  )
  await act(() => settle())
  const trigger = await screen.findByRole("button", { name: "Export CSV" })
  const user = userEvent.setup()
  await user.tab()
  expect(trigger).toHaveFocus()
  await act(() => settle())
  const tip = screen.getByRole("tooltip", { hidden: true })
  expect(tip).toHaveClass("pp-tooltip")
  expect(tip).toHaveTextContent("Export CSV")
  expect(tip).toHaveAttribute("data-open")
  await user.keyboard("{Escape}")
  await act(() => settle())
  expect(trigger).toHaveFocus()
  expect(screen.getByRole("tooltip", { hidden: true })).not.toHaveAttribute("data-open")
})

test("describes a trigger that already has a name", async () => {
  render(
    <Tooltip content="Includes the buyer fee">
      <Button>$29,150</Button>
    </Tooltip>,
  )
  await act(() => settle())
  expect(screen.getByRole("button", { name: "$29,150" })).toHaveAccessibleDescription("Includes the buyer fee")
})
