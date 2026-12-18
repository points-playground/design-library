import { useState, type MouseEvent } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Link, type LinkVariant } from "./link"

export const meta: DemoMeta = {
  slug: "link",
  name: "Link",
  category: "Navigation and search",
  description: "Goes somewhere. Inline links sit in running copy, standalone links lead to the next page, subtle links stay quiet in dense rows. External links say they open a new tab.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  behaviors: ["renderElement"],
  keyboard: [
    { keys: "Enter", action: "Follows the link" },
    { keys: "Tab", action: "Moves to the next link or control" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "View the TABC filing" },
    variant: { type: "select", label: "Variant", options: ["inline", "standalone", "subtle"], default: "inline" },
    arrow: { type: "boolean", label: "Trailing arrow (standalone)", default: true },
    external: { type: "boolean", label: "Opens in a new tab", default: false },
  },
  code: (v) =>
    `<Link href="/filings/tabc-2291" variant="${str(v, "variant", "inline")}"${bool(v, "arrow") ? " arrow" : ""}${bool(v, "external") ? " external" : ""}>\n  ${str(v, "label")}\n</Link>`,
}

export function Demo({ values }: DemoProps) {
  const [visits, setVisits] = useState(0)
  const variant = str(values, "variant", "inline") as LinkVariant
  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setVisits((count) => count + 1)
  }
  const link = (
    <Link
      href="#tabc-2291"
      variant={variant}
      arrow={bool(values, "arrow", true)}
      external={bool(values, "external")}
      onClick={follow}
    >
      {str(values, "label", "View the TABC filing")}
    </Link>
  )
  return (
    <div className="pp-demo-stack">
      {variant === "inline" ? (
        <p className="pp-link-demo-copy">Salt Lick Kitchen filed for a mixed beverage permit on South Lamar. {link} to see the owner of record.</p>
      ) : (
        link
      )}
      <output className="pp-link-demo-status">
        {visits === 0 ? "Not opened yet" : `Opened the filing ${visits} ${visits === 1 ? "time" : "times"}`}
      </output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-stack">
      <p className="pp-link-demo-copy">
        Filed on South Lamar. <Link href="#preview" tabIndex={-1}>See the owner</Link>
      </p>
      <div className="pp-demo-row">
        <Link href="#preview" variant="standalone" arrow tabIndex={-1}>
          All Hale lots
        </Link>
        <Link href="#preview" variant="subtle" tabIndex={-1}>
          GovDeals
        </Link>
      </div>
    </div>
  )
}
