import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { Card, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle } from "./card"

test("a static card renders a div with a level 3 heading by default", () => {
  const { container } = render(
    <Card variant="tinted">
      <CardMedia src="/photos/estate-clock.jpg" alt="Walnut mantel clock" aspect="16/9" />
      <CardHeader>
        <CardTitle>Seth Thomas mantel clock</CardTitle>
        <CardDescription>Lot 214, Hale estate</CardDescription>
      </CardHeader>
      <CardFooter>$340</CardFooter>
    </Card>,
  )
  const root = container.firstElementChild as HTMLElement
  expect(root.tagName).toBe("DIV")
  expect(root).toHaveClass("pp-card")
  expect(root).toHaveAttribute("data-variant", "tinted")
  expect(root).not.toHaveAttribute("data-interactive")
  expect(screen.getByRole("heading", { level: 3, name: "Seth Thomas mantel clock" })).toHaveClass("pp-card-title")
  expect(screen.getByText("Lot 214, Hale estate").tagName).toBe("P")
  const img = screen.getByRole("img", { name: "Walnut mantel clock" })
  expect(img.parentElement).toHaveStyle({ aspectRatio: "16/9" })
})

test("CardTitle honours headingLevel", () => {
  render(
    <Card>
      <CardTitle headingLevel={5}>Slip 42</CardTitle>
    </Card>,
  )
  expect(screen.getByRole("heading", { level: 5, name: "Slip 42" })).toBeInTheDocument()
})

test("href renders the card as a focusable link with phrasing-safe parts", async () => {
  const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault())
  render(
    <Card href="/slips/42" onClick={onClick}>
      <CardMedia src="/photos/slipmap-dock.jpg" alt="" />
      <CardHeader>
        <CardTitle>Slip 42, Pilot House Marina</CardTitle>
        <CardDescription>$186 a night</CardDescription>
      </CardHeader>
    </Card>,
  )
  const link = screen.getByRole("link", { name: /Slip 42, Pilot House Marina/ })
  expect(link).toHaveAttribute("href", "/slips/42")
  expect(link).toHaveAttribute("data-interactive")
  expect(screen.queryByRole("heading")).toBeNull()
  expect(link.querySelectorAll("div, p, h1, h2, h3, h4, h5, h6")).toHaveLength(0)
  const user = userEvent.setup()
  await user.tab()
  expect(link).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(onClick).toHaveBeenCalledTimes(1)
})

test("interactive renders an SDK button that presses on click, Enter and Space", async () => {
  const onClick = vi.fn()
  render(
    <Card interactive onClick={onClick} variant="elevated">
      <CardTitle>Cat 262D skid steer</CardTitle>
      <CardDescription>GovDeals, 31 miles from Columbus</CardDescription>
    </Card>,
  )
  const button = screen.getByRole("button", { name: /Cat 262D skid steer/ })
  expect(button).toHaveAttribute("type", "button")
  expect(button).toHaveAttribute("data-slot", "button")
  expect(button).toHaveClass("pp-card")
  expect(screen.queryByRole("heading")).toBeNull()
  expect(screen.getByText("Cat 262D skid steer").tagName).toBe("SPAN")
  const user = userEvent.setup()
  await user.click(button)
  await user.tab()
  await user.tab({ shift: true })
  expect(button).toHaveFocus()
  await user.keyboard("{Enter}")
  await user.keyboard(" ")
  expect(onClick).toHaveBeenCalledTimes(3)
})

test("a disabled button card ignores presses", async () => {
  const onClick = vi.fn()
  render(
    <Card interactive disabled onClick={onClick}>
      <CardTitle>Slip 17</CardTitle>
    </Card>,
  )
  const button = screen.getByRole("button", { name: "Slip 17" })
  expect(button).toHaveAttribute("data-disabled")
  await userEvent.setup().click(button)
  expect(onClick).not.toHaveBeenCalled()
})
