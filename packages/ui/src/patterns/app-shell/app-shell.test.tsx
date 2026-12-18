import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Radar, Users } from "lucide-react"
import { expect, test, vi } from "vitest"
import {
  AppShell,
  AppShellAccountMenu,
  AppShellHeader,
  AppShellMain,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellSidebar,
} from "./app-shell"

function Shell({ onSignOut = vi.fn(), onFeed = vi.fn() }) {
  return (
    <AppShell
      strip
      sidebarTone="dark"
      sidebar={
        <AppShellSidebar brand="Opening Radar" footer={<AppShellAccountMenu name="Dana Ruiz" email="dana@ruizfoods.com" onSignOut={onSignOut} />}>
          <AppShellNavGroup label="Workspace">
            <AppShellNavItem href="/app" icon={Radar} current badge="12">
              Feed
            </AppShellNavItem>
            <AppShellNavItem icon={Users} onClick={onFeed}>
              Owners
            </AppShellNavItem>
          </AppShellNavGroup>
        </AppShellSidebar>
      }
    >
      <AppShellHeader actions={<button type="button">New note</button>}>Feed</AppShellHeader>
      <AppShellMain>
        <p>Body</p>
      </AppShellMain>
    </AppShell>
  )
}

test("renders landmarks, the current page and tone attributes", () => {
  render(<Shell />)
  const nav = screen.getByRole("navigation", { name: "Workspace" })
  const list = within(nav).getByRole("list", { name: "Workspace" })
  expect(within(list).getByRole("link", { name: /Feed/ })).toHaveAttribute("aria-current", "page")
  expect(within(list).getByRole("button", { name: "Owners" })).not.toHaveAttribute("aria-current")
  expect(screen.getByRole("main")).toHaveTextContent("Body")
  expect(screen.getByRole("banner")).toHaveTextContent("Feed")
  const root = document.querySelector(".pp-app-shell")
  expect(root).toHaveAttribute("data-sidebar-tone", "dark")
  expect(root).toHaveAttribute("data-strip", "")
})

test("the menu button opens a navigation sheet and a nav item closes it", async () => {
  const user = userEvent.setup()
  const onFeed = vi.fn()
  render(<Shell onFeed={onFeed} />)
  await user.click(screen.getByRole("button", { name: "Open navigation" }))
  const sheet = await screen.findByRole("dialog", { name: "Opening Radar" })
  await user.click(within(sheet).getByRole("button", { name: "Owners" }))
  expect(onFeed).toHaveBeenCalledTimes(1)
  await vi.waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
})

test("the account menu signs out", async () => {
  const user = userEvent.setup()
  const onSignOut = vi.fn()
  render(<Shell onSignOut={onSignOut} />)
  await user.click(screen.getByRole("button", { name: "Account: Dana Ruiz" }))
  await user.click(await screen.findByRole("menuitem", { name: "Sign out" }))
  expect(onSignOut).toHaveBeenCalledTimes(1)
})

test("parts outside AppShell throw a clear error", () => {
  vi.spyOn(console, "error").mockImplementation(() => {})
  expect(() => render(<AppShellHeader>Lost</AppShellHeader>)).toThrow(/inside <AppShell>/)
})
