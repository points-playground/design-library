import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Bell } from "lucide-react"
import { expect, test, vi } from "vitest"
import { Alert } from "./alert"

test("renders its tone, title and body with a named dismiss button", async () => {
  const user = userEvent.setup()
  const onDismiss = vi.fn()
  const { container } = render(
    <Alert tone="danger" title="Square sync failed" onDismiss={onDismiss}>
      Lots 41 to 58 did not sync.
    </Alert>,
  )
  const alert = container.querySelector(".pp-alert")!
  expect(alert).toHaveAttribute("data-tone", "danger")
  expect(alert).not.toHaveAttribute("role")
  expect(screen.getByText("Square sync failed")).toBeInTheDocument()
  const dismiss = screen.getByRole("button", { name: "Dismiss" })
  await user.tab()
  expect(dismiss).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(onDismiss).toHaveBeenCalledTimes(1)
})

test("defaults to info, hides its icon from readers and maps live to aria-live", () => {
  const { container } = render(<Alert live="polite">Filings post at 6 PM.</Alert>)
  const alert = container.querySelector(".pp-alert")!
  expect(alert).toHaveAttribute("data-tone", "info")
  expect(alert).toHaveAttribute("aria-live", "polite")
  expect(container.querySelector(".pp-alert-icon")).toHaveAttribute("aria-hidden", "true")
  expect(screen.queryByRole("button")).not.toBeInTheDocument()
})

test("takes a custom icon or none", () => {
  const { container, rerender } = render(<Alert icon={Bell}>Watching 3 lots.</Alert>)
  expect(container.querySelector(".lucide-bell")).toBeInTheDocument()
  rerender(<Alert icon={false}>Watching 3 lots.</Alert>)
  expect(container.querySelector(".pp-alert-icon")).not.toBeInTheDocument()
})
