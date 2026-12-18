import { VENTURES, type Venture } from "@pp/tokens"
import { Button, Drawer, Select, TextField } from "@pp/ui"
import { PanelLeft, Search } from "lucide-react"
import { useState } from "react"
import { DEMOS, groupDemos } from "../registry/discover"
import { NavLink } from "./NavLink"

const VENTURE_ITEMS = [
  { value: "all", label: "All ventures" },
  ...VENTURES.map((venture) => ({ value: venture.id, label: venture.id })),
]

function RailContent({ current, onNavigate, heading = true }: { current?: string; onNavigate?: () => void; heading?: boolean }) {
  const [venture, setVenture] = useState<Venture | "all">("all")
  const [query, setQuery] = useState("")
  const groups = groupDemos(venture, query)
  const shown = groups.reduce((total, group) => total + group.demos.length, 0)

  return (
    <>
      <div className="flex flex-col gap-3 border-b border-(--pp-hairline-soft) p-4">
        <div className="flex items-baseline justify-between">
          {heading ? <h2 className="text-[14px] font-semibold text-(--pp-ink)">Components</h2> : <span />}
          <p className="pp-mono text-[12px] text-(--pp-ink-3)" aria-live="polite">
            {shown} of {DEMOS.length}
          </p>
        </div>
        <TextField
          label="Filter components"
          hideLabel
          placeholder="Filter by name"
          icon={<Search aria-hidden="true" />}
          value={query}
          onValueChange={setQuery}
        />
        <Select
          label="Used by"
          size="sm"
          items={VENTURE_ITEMS}
          value={venture}
          onValueChange={(value) => setVenture((value ?? "all") as Venture | "all")}
        />
      </div>
      <nav aria-label="Components by category" className="flex-1 overflow-y-auto px-2 py-3">
        {groups.map((group) => (
          <section key={group.category} className="mb-4">
            <h3 className="flex items-center justify-between px-2 pb-1 text-[12.5px] font-medium text-(--pp-ink-3)">
              {group.category}
              <span className="pp-mono text-[11.5px]">{group.demos.length}</span>
            </h3>
            <ul className="flex flex-col">
              {group.demos.map((demo) => (
                <li key={demo.meta.slug}>
                  <NavLink
                    to={{ page: "components", slug: demo.meta.slug }}
                    current={current === demo.meta.slug}
                    className="studio-rail-link"
                    onNavigate={onNavigate}
                  >
                    {demo.meta.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && (
          <p className="px-2 text-[13px] text-(--pp-ink-3)">No components match. Clear the filter to see all {DEMOS.length}.</p>
        )}
      </nav>
    </>
  )
}

export function LeftRail({ current }: { current?: string }) {
  return (
    <aside
      aria-label="Component library"
      className="sticky top-28 hidden h-[calc(100vh-7rem)] w-66 shrink-0 flex-col border-r border-(--pp-hairline) bg-white lg:flex"
    >
      <RailContent current={current} />
    </aside>
  )
}

export function RailDrawer({ current }: { current?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="lg:hidden">
      <Drawer
        side="left"
        width={320}
        title="Components"
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Button variant="secondary" size="sm">
            <PanelLeft aria-hidden="true" />
            <span>All components</span>
          </Button>
        }
      >
        <div className="studio-rail-drawer -mx-6 -mb-6 flex flex-col">
          <RailContent current={current} heading={false} onNavigate={() => setOpen(false)} />
        </div>
      </Drawer>
    </div>
  )
}
