import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { Link } from "./link"

test("renders an inline anchor by default", () => {
  render(<Link href="/filings/tabc-2291">View the TABC filing</Link>)
  const link = screen.getByRole("link", { name: "View the TABC filing" })
  expect(link).toHaveAttribute("href", "/filings/tabc-2291")
  expect(link).toHaveClass("pp-link")
  expect(link).toHaveAttribute("data-variant", "inline")
  expect(link).not.toHaveAttribute("target")
  expect(link).not.toHaveAttribute("rel")
})

test("external links open a new tab and say so", () => {
  render(
    <Link href="https://www.tabc.texas.gov" external>
      Texas licensing records
    </Link>,
  )
  const link = screen.getByRole("link", { name: /^Texas licensing records\s*\(opens in a new tab\)$/ })
  expect(link).toHaveAttribute("target", "_blank")
  expect(link).toHaveAttribute("rel", "noreferrer")
  const hidden = screen.getByText("(opens in a new tab)")
  expect(hidden).toHaveClass("pp-visually-hidden")
  expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
})

test("standalone links can carry a trailing arrow", () => {
  render(
    <Link href="/lots" variant="standalone" arrow>
      All Hale lots
    </Link>,
  )
  const link = screen.getByRole("link", { name: "All Hale lots" })
  expect(link).toHaveAttribute("data-variant", "standalone")
  expect(link.querySelector(".pp-link-arrow")).not.toBeNull()
})
