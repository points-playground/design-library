import { Inbox, SearchX, Store } from "lucide-react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Button } from "../../components/button/button"
import { EmptyState } from "./empty-state"

const icons = { "search-x": SearchX, store: Store, inbox: Inbox, none: undefined }

export const meta: DemoMeta = {
  slug: "empty-state",
  name: "Empty state",
  category: "Data and product patterns",
  description: "Says why a list is empty and offers the one action that fills it again.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [{ keys: "Tab", action: "Reaches the recovery action" }],
  controls: {
    title: { type: "text", label: "Title", default: "No filings match these filters" },
    description: { type: "text", label: "Description", default: "Clear the Houston filter to see all 14 openings." },
    icon: { type: "select", label: "Icon", options: ["search-x", "store", "inbox", "none"], default: "search-x" },
    tone: { type: "select", label: "Tone", options: ["plain", "muted"], default: "plain" },
    action: { type: "boolean", label: "Action", default: true },
  },
  code: (v) =>
    `<EmptyState\n  icon={SearchX}\n  title="${str(v, "title")}"\n  description="${str(v, "description")}"\n  action={<Button variant="secondary">Clear filters</Button>}\n/>`,
}

export function Demo({ values }: DemoProps) {
  return (
    <div style={{ width: "100%", maxWidth: 520 }}>
      <EmptyState
        icon={icons[str(values, "icon", "search-x") as keyof typeof icons]}
        title={str(values, "title", "No filings match these filters")}
        description={str(values, "description") || undefined}
        tone={str(values, "tone", "plain") as "plain" | "muted"}
        action={bool(values, "action", true) ? <Button variant="secondary">Clear filters</Button> : undefined}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <EmptyState
      icon={SearchX}
      tone="muted"
      title="No machines under $20,000"
      description="Widen the radius past 150 miles."
    />
  )
}
