import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Badge } from "../badge/badge"
import { Card, CardBody, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle, type CardVariant } from "./card"

export const meta: DemoMeta = {
  slug: "card",
  name: "Card",
  category: "Primitives",
  description: "A composable surface for one lot, slip, filing or machine. Six grounds, an optional photo on top, and a link or button form that whole-card clicks can trust.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [
    { keys: "Tab", action: "Moves focus to a link or button card" },
    { keys: "Enter", action: "Opens a link card or presses a button card" },
    { keys: "Space", action: "Presses a button card" },
  ],
  controls: {
    variant: {
      type: "select",
      label: "Variant",
      options: ["default", "elevated", "tinted", "muted", "highlight", "accent"],
      default: "default",
    },
    mode: { type: "select", label: "Interaction", options: ["static", "link", "button"], default: "static" },
    media: { type: "boolean", label: "Photo", default: true },
  },
  code: (v) => {
    const mode = str(v, "mode", "static")
    const rootProps = mode === "link" ? ' href="/lots/214"' : mode === "button" ? " interactive onClick={openLot}" : ""
    return `<Card variant="${str(v, "variant", "default")}"${rootProps}>\n${bool(v, "media", true) ? '  <CardMedia src="/photos/estate-clock.jpg" alt="Walnut mantel clock" aspect="4/3" />\n' : ""}  <CardHeader>\n    <CardTitle>Seth Thomas mantel clock</CardTitle>\n    <CardDescription>Lot 214, Hale estate</CardDescription>\n  </CardHeader>\n  <CardFooter>...</CardFooter>\n</Card>`
  },
}

export function Demo({ values }: DemoProps) {
  const mode = str(values, "mode", "static")
  const variant = str(values, "variant", "default") as CardVariant
  const rootProps = mode === "link" ? { href: "#lot-214" } : mode === "button" ? { interactive: true, onClick: () => {} } : {}
  return (
    <div style={{ maxWidth: 320, width: "100%" }}>
      <Card variant={variant} {...rootProps}>
        {bool(values, "media", true) && (
          <CardMedia src="/photos/estate-clock.jpg" alt="Walnut Seth Thomas mantel clock on a sideboard" aspect="4/3" />
        )}
        <CardHeader>
          <CardTitle>Seth Thomas mantel clock</CardTitle>
          <CardDescription>Lot 214, Hale estate. Walnut case, runs and chimes on the hour.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Badge tone={variant === "accent" ? "neutral" : "positive"}>Sold Friday</Badge>
          <span className="pp-mono">$340</span>
        </CardFooter>
      </Card>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-stack" style={{ maxWidth: 240, width: "100%" }}>
      <Card href="#slip-42" variant="default">
        <CardTitle>Slip 42, Pilot House Marina</CardTitle>
        <CardDescription>45 ft max, shore power, $186 a night</CardDescription>
      </Card>
      <Card variant="tinted">
        <CardBody>
          <CardTitle headingLevel={4}>Barton Springs Taqueria</CardTitle>
          <CardDescription>Owner matched, filed Dec 16</CardDescription>
        </CardBody>
      </Card>
    </div>
  )
}
