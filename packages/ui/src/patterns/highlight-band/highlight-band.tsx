import { useId, type ComponentProps, type CSSProperties, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Element, type ElementRender } from "../../lib/element"

export type HighlightBandProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode
  description?: ReactNode
  overlap?: number
  headingLevel?: 2 | 3
  tone?: "accent"
  render?: ElementRender
}

export function HighlightBand({
  title,
  description,
  overlap = 96,
  headingLevel = 2,
  tone = "accent",
  children,
  className,
  style,
  render,
  ...props
}: HighlightBandProps) {
  const id = useId()
  const Heading = headingLevel === 3 ? "h3" : "h2"
  const hasContent = children !== undefined && children !== null && children !== false
  return (
    <Element
      tag="section"
      render={render}
      aria-labelledby={`${id}-title`}
      className={cx("pp-highlight-band", className)}
      data-tone={tone}
      data-overlapping={hasContent ? "" : undefined}
      style={{ "--pp-band-overlap": `${overlap}px`, ...style } as CSSProperties}
      {...props}
    >
      <div className="pp-highlight-band-fill">
        <div className="pp-highlight-band-inner">
          <Heading id={`${id}-title`} className="pp-highlight-band-title">
            {title}
          </Heading>
          {description ? <p className="pp-highlight-band-description">{description}</p> : null}
        </div>
      </div>
      {hasContent ? <div className="pp-highlight-band-content">{children}</div> : null}
    </Element>
  )
}
