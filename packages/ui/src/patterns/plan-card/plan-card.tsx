import { Check } from "lucide-react"
import type { HTMLAttributes, ReactNode } from "react"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/card/card"
import { cx } from "../../lib/cx"

export type PlanCardProps = Omit<HTMLAttributes<HTMLElement>, "children" | "title" | "onClick"> & {
  name: ReactNode
  price: ReactNode
  period?: string
  cadence?: string
  description?: ReactNode
  features: readonly ReactNode[]
  action?: ReactNode
  footnote?: ReactNode
  featured?: boolean
  badge?: ReactNode
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

export function PlanCard({
  name,
  price,
  period,
  cadence,
  description,
  features,
  action,
  footnote,
  featured,
  badge,
  headingLevel = 3,
  className,
  ...props
}: PlanCardProps) {
  const per = period ?? cadence
  const cadenceLine = period !== undefined && cadence ? cadence : null
  return (
    <Card
      {...props}
      variant="default"
      className={cx("pp-plan-card", className)}
      data-featured={featured ? "" : undefined}
    >
      <CardHeader className="pp-plan-card-header">
        <div className="pp-plan-card-heading">
          <CardTitle headingLevel={headingLevel}>{name}</CardTitle>
          {badge ? <div className="pp-plan-card-badge">{badge}</div> : null}
        </div>
        <p className="pp-plan-card-price">
          <span className="pp-plan-card-amount">{price}</span>
          {per ? <span className="pp-plan-card-period">{per}</span> : null}
        </p>
        {cadenceLine ? <p className="pp-plan-card-cadence">{cadenceLine}</p> : null}
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <ul className="pp-plan-card-features">
        {features.map((feature, index) => (
          <li key={typeof feature === "string" ? feature : index}>
            <Check aria-hidden="true" strokeWidth={1.75} className="pp-plan-card-check" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      {action || footnote ? (
        <CardFooter className="pp-plan-card-footer">
          {action}
          {footnote ? <p className="pp-plan-card-footnote">{footnote}</p> : null}
        </CardFooter>
      ) : null}
    </Card>
  )
}

export const PricingCard = PlanCard
export type PricingCardProps = PlanCardProps
