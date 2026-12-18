import { Badge } from "../../components/badge/badge"
import { Button } from "../../components/button/button"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { PlanCard } from "./plan-card"

export const meta: DemoMeta = {
  slug: "plan-card",
  name: "Plan card",
  category: "Data and product patterns",
  description: "One pricing plan: name, price and cadence, a checked feature list and its action. The featured plan gets a solid accent edge.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [{ keys: "Tab", action: "Moves to the plan's action" }],
  controls: {
    plan: { type: "select", label: "Plan", options: ["opening-radar", "iron-sniper", "estate-comp"], default: "opening-radar" },
    featured: { type: "boolean", label: "Featured", default: true },
    badge: { type: "boolean", label: "Badge", default: true },
  },
  code: (v) => {
    const plan = plans[str(v, "plan", "opening-radar")] ?? plans["opening-radar"]
    return `<PlanCard\n  name="${plan.name}"\n  price="${plan.price}"\n  period="${plan.period}"${bool(v, "featured", true) ? "\n  featured" : ""}${bool(v, "badge", true) ? `\n  badge={<Badge tone="highlight">${plan.badge}</Badge>}` : ""}\n  features={[${plan.features.map((f) => `"${f}"`).join(", ")}]}\n  action={<Button block>${plan.action}</Button>}\n/>`
  },
}

const plans: Record<
  string,
  { name: string; price: string; period: string; description: string; badge: string; features: string[]; action: string; footnote: string }
> = {
  "opening-radar": {
    name: "Austin Pro",
    price: "$149",
    period: "a month",
    description: "Every restaurant filing in Austin with the owner attached, the day it lands.",
    badge: "Most teams",
    features: ["TABC and city permit filings daily", "Owner name, phone and LLC", "Text alerts for your ZIP codes", "CSV export for your CRM"],
    action: "Start a free week",
    footnote: "Cancel any time before day 7 and pay nothing.",
  },
  "iron-sniper": {
    name: "Dealer",
    price: "$79",
    period: "a month",
    description: "Auction machinery under dealer retail within 120 miles of Columbus.",
    badge: "Best spread",
    features: ["GovDeals, Purple Wave and IronPlanet", "Spread over dealer retail on every lot", "Closing-today text at 7 AM"],
    action: "Watch Columbus",
    footnote: "Billed monthly. Add a second yard for $29.",
  },
  "estate-comp": {
    name: "Per sale",
    price: "$39",
    period: "per estate",
    description: "Comps, Square tags and a family settlement for one house.",
    badge: "No subscription",
    features: ["Sold comps for every tagged lot", "Square tags printed by item name", "Settlement sheet the family can read"],
    action: "Price the Hale estate",
    footnote: "Charged when you send the settlement.",
  },
}

export function Demo({ values }: DemoProps) {
  const plan = plans[str(values, "plan", "opening-radar")] ?? plans["opening-radar"]
  const featured = bool(values, "featured", true)
  return (
    <div style={{ maxWidth: 340, width: "100%" }}>
      <PlanCard
        name={plan.name}
        price={plan.price}
        period={plan.period}
        description={plan.description}
        featured={featured}
        badge={bool(values, "badge", true) ? <Badge tone="highlight">{plan.badge}</Badge> : undefined}
        features={plan.features}
        action={
          <Button block variant={featured ? "primary" : "secondary"}>
            {plan.action}
          </Button>
        }
        footnote={plan.footnote}
      />
    </div>
  )
}

export function MatrixPreview() {
  const plan = plans["iron-sniper"]
  return (
    <div style={{ maxWidth: 240, width: "100%" }}>
      <PlanCard
        name={plan.name}
        price={plan.price}
        cadence={plan.period}
        featured
        features={plan.features.slice(0, 2)}
        action={
          <Button block size="sm">
            {plan.action}
          </Button>
        }
      />
    </div>
  )
}
