import { useState } from "react"
import { num, type DemoMeta, type DemoProps } from "../../demo"
import { Breadcrumb, type BreadcrumbItem } from "./breadcrumb"

export const meta: DemoMeta = {
  slug: "breadcrumb",
  name: "Breadcrumb",
  category: "Navigation and search",
  description: "Shows where a page sits, from the sale down to a single lot. Long trails fold their middle behind a button, and long names truncate with the full name on hover.",
  usedBy: ["estate-comp", "park-slip-maps", "opening-radar"],
  uiSdk: ["@ui-sdk/react/button", "@ui-sdk/react/primitive"],
  keyboard: [
    { keys: "Tab", action: "Moves through each link and the collapsed levels button" },
    { keys: "Enter", action: "Follows a link, or reveals the full trail and focuses its first revealed level" },
  ],
  controls: {
    maxItems: { type: "number", label: "Max items (0 shows all)", default: 4, min: 0, max: 6, step: 1 },
  },
  code: (v) =>
    `<Breadcrumb\n  items={[\n    { label: "Estate sales", href: "/sales" },\n    { label: "Travis County", href: "/sales/travis" },\n    { label: "Hale family settlement", href: "/sales/hale" },\n    { label: "Lot 214: Walnut sideboard" },\n  ]}${num(v, "maxItems", 4) > 0 ? `\n  maxItems={${num(v, "maxItems", 4)}}` : ""}\n/>`,
}

const TRAIL = ["Estate sales", "Texas", "Travis County", "Hale family settlement", "Kitchen and dining"]

export function Demo({ values }: DemoProps) {
  const [visited, setVisited] = useState("")
  const maxItems = num(values, "maxItems", 4)
  const items: BreadcrumbItem[] = [
    ...TRAIL.map((label) => ({
      label,
      href: `#${label.toLowerCase().replaceAll(" ", "-")}`,
      onClick: () => setVisited(label),
    })),
    { label: "Lot 214: Mid-century walnut sideboard by Lane" },
  ]
  return (
    <div className="pp-demo-stack">
      <Breadcrumb
        key={maxItems}
        items={items}
        maxItems={maxItems > 0 ? maxItems : undefined}
        onClickCapture={(event) => {
          if ((event.target as HTMLElement).closest("a")) event.preventDefault()
        }}
      />
      <output className="pp-breadcrumb-demo-status">{visited ? `Went to ${visited}` : "Viewing Lot 214 in the Hale family settlement"}</output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <Breadcrumb
      aria-label="Breadcrumb preview"
      maxItems={3}
      items={[
        { label: "Marinas", href: "#preview" },
        { label: "Key Largo", href: "#preview" },
        { label: "Pilot House Marina", href: "#preview" },
        { label: "Slip 42" },
      ]}
    />
  )
}
