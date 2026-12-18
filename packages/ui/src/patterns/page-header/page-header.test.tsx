import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { PageHeader } from "./page-header"

test("renders one heading with breadcrumb, status, subtitle and actions", () => {
  render(
    <PageHeader
      title="Little Ember Pizza"
      breadcrumb={[{ label: "Owners", href: "/app/owners" }, { label: "Little Ember Pizza" }]}
      status={<span>Owner matched</span>}
      description="Filed Dec 12."
      actions={<button type="button">Share proof</button>}
      divider
    />,
  )
  expect(screen.getByRole("heading", { level: 1, name: "Little Ember Pizza" })).toBeInTheDocument()
  expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Owners" })).toHaveAttribute("href", "/app/owners")
  expect(screen.getByText("Owner matched")).toBeInTheDocument()
  expect(screen.getByText("Filed Dec 12.")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Share proof" })).toBeInTheDocument()
  expect(document.querySelector(".pp-page-header")).toHaveAttribute("data-divider", "")
})

test("drops the breadcrumb when there is none and honors headingLevel", () => {
  render(<PageHeader title="Ranked lots" headingLevel={2} />)
  expect(screen.getByRole("heading", { level: 2, name: "Ranked lots" })).toBeInTheDocument()
  expect(screen.queryByRole("navigation")).toBeNull()
})
