import { Bell, Bookmark, FileText, Gauge, Inbox, Map, Radar, Settings, Truck, Users } from "lucide-react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Badge } from "../../components/badge/badge"
import { Button } from "../../components/button/button"
import { PageHeader } from "../page-header/page-header"
import {
  AppShell,
  AppShellAccountMenu,
  AppShellHeader,
  AppShellMain,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellSidebar,
  type AppShellTone,
} from "./app-shell"

export const meta: DemoMeta = {
  slug: "app-shell",
  name: "App shell",
  category: "Navigation and search",
  description:
    "The signed-in /app workspace frame: a white or charcoal sidebar with grouped nav, a header with actions, an account menu with sign out, and a left sheet on narrow screens.",
  usedBy: ["opening-radar", "iron-sniper"],
  uiSdk: ["@ui-sdk/react/drawer", "@ui-sdk/react/menu", "@ui-sdk/react/primitive"],
  behaviors: ["Left sheet under 860px", "Nav closes the sheet"],
  keyboard: [
    { keys: "Tab", action: "Moves through nav items, header actions and the account menu" },
    { keys: "Enter or Space", action: "Opens the account menu or the narrow-screen navigation sheet" },
    { keys: "Escape", action: "Closes the sheet or menu and returns focus to its trigger" },
  ],
  controls: {
    product: { type: "select", label: "Product", options: ["opening-radar", "iron-sniper"], default: "opening-radar" },
    sidebarTone: { type: "select", label: "Sidebar", options: ["light", "dark"], default: "light" },
    strip: { type: "boolean", label: "6px accent strip", default: true },
  },
  code: (v) =>
    `<AppShell sidebarTone="${str(v, "sidebarTone", "light")}"${bool(v, "strip") ? " strip" : ""}\n  sidebar={\n    <AppShellSidebar brand="Opening Radar" footer={<AppShellAccountMenu name="Dana Ruiz" email="dana@ruizfoods.com" onSignOut={signOut} />}>\n      <AppShellNavGroup label="Workspace">\n        <AppShellNavItem href="/app" icon={Radar} current badge="12">Feed</AppShellNavItem>\n        <AppShellNavItem href="/app/owners" icon={Users}>Owners</AppShellNavItem>\n      </AppShellNavGroup>\n    </AppShellSidebar>\n  }\n>\n  <AppShellHeader actions={<Button size="sm">New note</Button>}>Feed</AppShellHeader>\n  <AppShellMain>...</AppShellMain>\n</AppShell>`,
}

const PRODUCTS = {
  "opening-radar": {
    brand: "Opening Radar",
    groups: [
      {
        label: "Workspace",
        items: [
          { href: "#feed", icon: Radar, label: "Feed", badge: "12" },
          { href: "#owners", icon: Users, label: "Owners" },
          { href: "#metros", icon: Map, label: "Metros" },
          { href: "#notes", icon: FileText, label: "Notes" },
        ],
      },
      { label: "Account", items: [{ href: "#settings", icon: Settings, label: "Settings" }] },
    ],
    person: { name: "Dana Ruiz", email: "dana@ruizfoods.com" },
    title: "Austin feed",
    description: "New TABC and city permit filings, newest first.",
    action: "Share metro proof",
  },
  "iron-sniper": {
    brand: "Iron Sniper",
    groups: [
      {
        label: "Deals",
        items: [
          { href: "#deals", icon: Gauge, label: "Ranked lots", badge: "37" },
          { href: "#watchlists", icon: Bookmark, label: "Watchlists" },
          { href: "#alerts", icon: Bell, label: "Alerts", badge: "4" },
          { href: "#dealers", icon: Truck, label: "Dealers" },
        ],
      },
      { label: "Account", items: [{ href: "#inbox", icon: Inbox, label: "Alert log" }] },
    ],
    person: { name: "Cole Brandt", email: "cole@brandtexcavating.com" },
    title: "Ranked lots",
    description: "Auction lots within 120 miles of Columbus, ranked by spread to dealer retail.",
    action: "Add watchlist",
  },
} as const

export function Demo({ values }: DemoProps) {
  const product = PRODUCTS[str(values, "product", "opening-radar") as keyof typeof PRODUCTS] ?? PRODUCTS["opening-radar"]
  return (
    <div style={{ width: "100%", border: "1px solid var(--pp-hairline)", borderRadius: "var(--pp-radius-lg)", overflow: "hidden" }}>
      <AppShell
        sidebarTone={str(values, "sidebarTone", "light") as AppShellTone}
        strip={bool(values, "strip", true)}
        style={{ ["--pp-app-shell-min-height" as string]: "560px" }}
        sidebar={
          <AppShellSidebar
            brand={product.brand}
            footer={<AppShellAccountMenu name={product.person.name} email={product.person.email} items={[{ value: "settings", label: "Account settings", icon: Settings }]} />}
          >
            {product.groups.map((group) => (
              <AppShellNavGroup key={group.label} label={group.label}>
                {group.items.map((item, index) => (
                  <AppShellNavItem
                    key={item.href}
                    href={item.href}
                    icon={item.icon}
                    current={group === product.groups[0] && index === 0}
                    badge={"badge" in item ? item.badge : undefined}
                    onClick={(event) => event.preventDefault()}
                  >
                    {item.label}
                  </AppShellNavItem>
                ))}
              </AppShellNavGroup>
            ))}
          </AppShellSidebar>
        }
      >
        <AppShellHeader actions={<Button size="sm">{product.action}</Button>}>{product.title}</AppShellHeader>
        <AppShellMain>
          <PageHeader title={product.title} description={product.description} status={<Badge tone="positive" dot>Live</Badge>} />
        </AppShellMain>
      </AppShell>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 280, border: "1px solid var(--pp-hairline)", borderRadius: "var(--pp-radius)", overflow: "hidden" }}>
      <AppShell
        strip
        style={{ ["--pp-app-shell-min-height" as string]: "140px" }}
        sidebar={
          <AppShellSidebar brand="Opening Radar" navLabel="Preview workspace">
            <AppShellNavGroup>
              <AppShellNavItem href="#feed" icon={Radar} current>
                Feed
              </AppShellNavItem>
            </AppShellNavGroup>
          </AppShellSidebar>
        }
      >
        <AppShellHeader menuLabel="Open preview navigation">Feed</AppShellHeader>
      </AppShell>
    </div>
  )
}
