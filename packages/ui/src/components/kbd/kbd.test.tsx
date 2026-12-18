import { render } from "@testing-library/react"
import { expect, test } from "vitest"
import { Kbd, KbdCombo } from "./kbd"

test("renders a kbd keycap with its size", () => {
  const { container } = render(<Kbd size="sm">Esc</Kbd>)
  const key = container.querySelector("kbd")!
  expect(key).toHaveClass("pp-kbd")
  expect(key).toHaveAttribute("data-size", "sm")
  expect(key).toHaveTextContent("Esc")
})

test("a combo nests keys and hides the plus signs from readers", () => {
  const { container } = render(<KbdCombo keys={["Ctrl", "Shift", "K"]} />)
  const combo = container.querySelector(".pp-kbd-combo")!
  expect(combo.tagName).toBe("KBD")
  expect(combo.querySelectorAll("kbd.pp-kbd")).toHaveLength(3)
  const pluses = combo.querySelectorAll(".pp-kbd-plus")
  expect(pluses).toHaveLength(2)
  for (const plus of pluses) expect(plus).toHaveAttribute("aria-hidden", "true")
})
