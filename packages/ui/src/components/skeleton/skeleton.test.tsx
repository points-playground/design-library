import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { Skeleton, SkeletonGroup } from "./skeleton"

test("every skeleton is hidden from assistive tech", () => {
  const { container } = render(
    <>
      <Skeleton />
      <Skeleton shape="circle" width={40} />
      <Skeleton shape="rect" height={120} />
    </>,
  )
  const blocks = container.querySelectorAll(".pp-skeleton")
  expect(blocks).toHaveLength(3)
  for (const block of blocks) expect(block).toHaveAttribute("aria-hidden", "true")
  expect(blocks[1]).toHaveStyle({ width: "40px", height: "40px" })
})

test("text lines end on a shorter line", () => {
  const { container } = render(<Skeleton lines={3} />)
  const wrapper = container.firstElementChild!
  expect(wrapper).toHaveAttribute("aria-hidden", "true")
  const lines = wrapper.querySelectorAll(".pp-skeleton")
  expect(lines).toHaveLength(3)
  expect(lines[2]).toHaveStyle({ width: "60%" })
  expect(lines[0]).not.toHaveStyle({ width: "60%" })
})

test("a group is busy and names what is loading", () => {
  const { container } = render(
    <SkeletonGroup label="Austin filings">
      <Skeleton lines={2} />
    </SkeletonGroup>,
  )
  expect(container.firstElementChild).toHaveAttribute("aria-busy", "true")
  expect(screen.getByText("Loading Austin filings")).toHaveClass("pp-visually-hidden")
})
