import type { LucideIcon } from "lucide-react"
import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../lib/cx"

export interface FeatureGridItem {
  id: string
  title: ReactNode
  description: ReactNode
  icon?: LucideIcon
  meta?: ReactNode
}

export type FeatureGridMarker = "number" | "icon" | "none"

export type FeatureGridProps = Omit<HTMLAttributes<HTMLElement>, "title" | "children"> & {
  items: readonly FeatureGridItem[]
  heading?: ReactNode
  description?: ReactNode
  columns?: 2 | 3
  marker?: FeatureGridMarker
  headingLevel?: 2 | 3
}

export function FeatureGrid({
  items,
  heading,
  description,
  columns = 3,
  marker = "number",
  headingLevel = 2,
  className,
  ...props
}: FeatureGridProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3"
  const ItemHeading = headingLevel === 2 ? "h3" : "h4"
  const List = marker === "number" ? "ol" : "ul"
  return (
    <section {...props} className={cx("pp-feature-grid", className)} data-columns={columns} data-marker={marker}>
      {(heading || description) && (
        <div className="pp-feature-grid-intro">
          {heading && <Heading className="pp-feature-grid-heading">{heading}</Heading>}
          {description && <p className="pp-feature-grid-description">{description}</p>}
        </div>
      )}
      <List className="pp-feature-grid-list">
        {items.map((item, index) => (
          <li key={item.id} className="pp-feature-grid-item">
            {marker === "number" && (
              <span className="pp-feature-grid-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            {marker === "icon" && item.icon && (
              <span className="pp-feature-grid-icon" aria-hidden="true">
                <item.icon strokeWidth={1.75} />
              </span>
            )}
            <ItemHeading className="pp-feature-grid-title">{item.title}</ItemHeading>
            <p className="pp-feature-grid-text">{item.description}</p>
            {item.meta && <div className="pp-feature-grid-meta">{item.meta}</div>}
          </li>
        ))}
      </List>
    </section>
  )
}
