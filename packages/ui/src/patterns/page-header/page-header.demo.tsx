import { Download, Share2 } from "lucide-react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Badge } from "../../components/badge/badge"
import { Button } from "../../components/button/button"
import { PageHeader } from "./page-header"

export const meta: DemoMeta = {
  slug: "page-header",
  name: "Page header",
  category: "Navigation and search",
  description: "The top of every /app page: an optional breadcrumb, one plain heading, a status badge, a short subtitle and a trailing actions slot.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button", "@ui-sdk/react/primitive"],
  keyboard: [{ keys: "Tab", action: "Moves through breadcrumb links and actions" }],
  controls: {
    title: { type: "text", label: "Title", default: "Little Ember Pizza" },
    breadcrumb: { type: "boolean", label: "Breadcrumb", default: true },
    status: { type: "boolean", label: "Status badge", default: true },
    divider: { type: "boolean", label: "Bottom hairline", default: true },
  },
  code: (v) =>
    `<PageHeader\n  title="${str(v, "title", "Little Ember Pizza")}"${bool(v, "breadcrumb") ? `\n  breadcrumb={[{ label: "Owners", href: "/app/owners" }, { label: "${str(v, "title", "Little Ember Pizza")}" }]}` : ""}${bool(v, "status") ? `\n  status={<Badge tone="positive" dot>Owner matched</Badge>}` : ""}\n  description="Filed with TABC on Dec 12. Opening on South Lamar."\n  actions={<Button>Share proof</Button>}${bool(v, "divider") ? "\n  divider" : ""}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const title = str(values, "title", "Little Ember Pizza")
  return (
    <div style={{ width: "100%", maxWidth: 880 }}>
      <PageHeader
        title={title}
        breadcrumb={bool(values, "breadcrumb", true) ? [{ label: "Owners", href: "#owners" }, { label: title }] : undefined}
        status={bool(values, "status", true) ? <Badge tone="positive" dot>Owner matched</Badge> : undefined}
        description="Filed with TABC on Dec 12. Opening on South Lamar, Austin."
        divider={bool(values, "divider", true)}
        actions={
          <>
            <Button variant="secondary">
              <Download aria-hidden="true" strokeWidth={1.75} />
              Export
            </Button>
            <Button>
              <Share2 aria-hidden="true" strokeWidth={1.75} />
              Share proof
            </Button>
          </>
        }
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <PageHeader headingLevel={2} title="Ranked lots" status={<Badge tone="accent">37 new</Badge>} />
    </div>
  )
}
