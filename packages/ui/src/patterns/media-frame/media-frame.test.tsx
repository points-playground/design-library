import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { MediaFrame } from "./media-frame"

test("renders a figure with a cover image and a caption chip", () => {
  render(
    <MediaFrame
      src="/photos/slipmap-aerial.jpg"
      alt="Aerial view of Pilot House Marina"
      aspect="16/11"
      caption="Slip 42"
      captionMono
      captionPlacement="top-start"
      radius="md"
    />,
  )
  const figure = screen.getByRole("figure")
  expect(figure).toHaveClass("pp-media-frame")
  expect(figure).toHaveAttribute("data-radius", "md")
  expect(figure).toHaveStyle({ aspectRatio: "16/11" })
  const img = screen.getByRole("img", { name: "Aerial view of Pilot House Marina" })
  expect(img).toHaveAttribute("loading", "lazy")
  const caption = screen.getByText("Slip 42")
  expect(caption.tagName).toBe("FIGCAPTION")
  expect(caption).toHaveAttribute("data-placement", "top-start")
  expect(caption).toHaveAttribute("data-mono")
})

test("priority loads eagerly with high fetch priority and defaults to 4/3 without a caption", () => {
  const { container } = render(<MediaFrame src="/photos/estate-clock.jpg" alt="Mantel clock" priority />)
  const figure = container.querySelector("figure")!
  expect(figure).toHaveStyle({ aspectRatio: "4/3" })
  expect(figure).toHaveAttribute("data-radius", "lg")
  expect(figure.querySelector("figcaption")).toBeNull()
  const img = screen.getByRole("img", { name: "Mantel clock" })
  expect(img).toHaveAttribute("loading", "eager")
  expect(img).toHaveAttribute("fetchpriority", "high")
})
