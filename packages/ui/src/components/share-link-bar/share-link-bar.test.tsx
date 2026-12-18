import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { ShareLinkBar } from "./share-link-bar"

const URL = "https://openingradar.com/r/austin-tx?k=7Qm2xV9c"

test("copies the URL and shows a Copied state that resets", async () => {
  const user = userEvent.setup()
  const onCopy = vi.fn()
  render(<ShareLinkBar url={URL} label="Private proof link" onCopy={onCopy} copiedDuration={50} />)
  const field = screen.getByRole("textbox", { name: "Private proof link" })
  expect(field).toHaveValue(URL)
  expect(field).toHaveAttribute("readonly")
  await user.click(screen.getByRole("button", { name: "Copy link" }))
  expect(await navigator.clipboard.readText()).toBe(URL)
  expect(onCopy).toHaveBeenCalledWith(URL)
  const copied = screen.getByRole("button", { name: "Copied" })
  expect(copied).toHaveAttribute("data-copied", "")
  expect(screen.getByText("Link copied to the clipboard")).toBeInTheDocument()
  await act(() => new Promise((resolve) => setTimeout(resolve, 80)))
  expect(screen.getByRole("button", { name: "Copy link" })).not.toHaveAttribute("data-copied")
})

test("the open button links to the URL in a new tab, and can be hidden", () => {
  const { rerender } = render(<ShareLinkBar url={URL} />)
  const open = screen.getByRole("link", { name: "Open link in a new tab" })
  expect(open).toHaveAttribute("href", URL)
  expect(open).toHaveAttribute("target", "_blank")
  rerender(<ShareLinkBar url={URL} openHref={false} />)
  expect(screen.queryByRole("link")).toBeNull()
})
