import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { useId, type ReactNode } from "react"
import { cx } from "../../lib/cx"

export type CalloutTone = "tint" | "deep" | "outline" | "muted" | "highlight"

export type CalloutPanelProps = Omit<PartProps<"section">, "title" | "className" | "children"> & {
  children?: ReactNode
  tone?: CalloutTone
  title?: ReactNode
  description?: ReactNode
  media?: ReactNode
  actions?: ReactNode
  headingLevel?: 2 | 3 | 4
  layout?: "stack" | "row"
  className?: string
}

export function CalloutPanel({
  tone = "outline",
  title,
  description,
  media,
  actions,
  headingLevel = 3,
  layout = "stack",
  className,
  children,
  render,
  ...props
}: CalloutPanelProps) {
  const id = useId()
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4"
  const body = (
    <>
      {media ? <div className="pp-callout-panel-media">{media}</div> : null}
      <div className="pp-callout-panel-body">
        {title ? (
          <Heading id={`${id}-title`} className="pp-callout-panel-title">
            {title}
          </Heading>
        ) : null}
        {description ? <p className="pp-callout-panel-description">{description}</p> : null}
        {children}
      </div>
      {actions ? <div className="pp-callout-panel-actions">{actions}</div> : null}
    </>
  )
  return renderElement(
    "section",
    {
      "aria-labelledby": title ? `${id}-title` : undefined,
      ...props,
      className: cx("pp-callout-panel", className),
      "data-tone": tone,
      "data-layout": layout,
      children: body,
    },
    render,
  )
}
