import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../lib/cx"

export type HeroSplitTone = "light" | "dark"

export type HeroSplitProps = Omit<HTMLAttributes<HTMLElement>, "title" | "children"> & {
  headline: ReactNode
  description?: ReactNode
  actions?: ReactNode
  note?: ReactNode
  visual?: ReactNode
  tone?: HeroSplitTone
  headingLevel?: 1 | 2
  reverse?: boolean
}

export function HeroSplit({
  headline,
  description,
  actions,
  note,
  visual,
  tone = "light",
  headingLevel = 1,
  reverse,
  className,
  ...props
}: HeroSplitProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2"
  return (
    <section
      {...props}
      className={cx("pp-hero-split", className)}
      data-tone={tone}
      data-reverse={reverse ? "" : undefined}
      data-has-visual={visual ? "" : undefined}
    >
      <div className="pp-hero-split-inner">
        <div className="pp-hero-split-copy">
          <Heading className="pp-hero-split-headline">{headline}</Heading>
          {description && <p className="pp-hero-split-description">{description}</p>}
          {actions && <div className="pp-hero-split-actions">{actions}</div>}
          {note && <p className="pp-hero-split-note">{note}</p>}
        </div>
        {visual && <div className="pp-hero-split-visual">{visual}</div>}
      </div>
    </section>
  )
}
