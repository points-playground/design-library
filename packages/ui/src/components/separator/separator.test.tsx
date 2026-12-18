import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { Separator } from "./separator"

test("is a separator with its orientation and variant", () => {
  render(<Separator orientation="vertical" variant="double" />)
  const separator = screen.getByRole("separator")
  expect(separator).toHaveAttribute("aria-orientation", "vertical")
  expect(separator).toHaveAttribute("data-variant", "double")
  expect(separator).toHaveClass("pp-separator")
})

test("hides a decorative rule from assistive technology", () => {
  const { container } = render(<Separator decorative />)
  expect(screen.queryByRole("separator")).toBeNull()
  expect(container.querySelector('[data-slot="separator"]')).toHaveAttribute("data-variant", "hairline")
})
