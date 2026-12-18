import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { HeroSplit } from "./hero-split"

test("renders the headline, copy, actions, note and visual", () => {
  render(
    <HeroSplit
      aria-label="Intro"
      tone="dark"
      headline="Buy the machine before the dealer does."
      description="Ranked auction lots near you."
      actions={<a href="/sign-in">Set up alerts</a>}
      note="Cancel any time."
      visual={<img src="/preview.png" alt="Ranked lots preview" />}
    />,
  )
  const hero = screen.getByRole("region", { name: "Intro" })
  expect(hero).toHaveAttribute("data-tone", "dark")
  expect(hero).toHaveAttribute("data-has-visual", "")
  expect(screen.getByRole("heading", { level: 1, name: "Buy the machine before the dealer does." })).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Set up alerts" })).toBeInTheDocument()
  expect(screen.getByText("Cancel any time.")).toHaveClass("pp-hero-split-note")
  expect(screen.getByRole("img", { name: "Ranked lots preview" })).toBeInTheDocument()
})

test("stays single column without a visual", () => {
  render(<HeroSplit headline="Meet owners the week they file." headingLevel={2} />)
  expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument()
  expect(document.querySelector(".pp-hero-split")).not.toHaveAttribute("data-has-visual")
})
