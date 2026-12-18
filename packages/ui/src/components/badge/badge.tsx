import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type BadgeTone = "accent" | "highlight" | "positive" | "neutral" | "secondary" | "tag"

export type BadgeProps = PartProps<"span"> & {
  tone?: BadgeTone
  size?: "sm" | "md"
  shape?: "rounded" | "pill"
  mono?: boolean
  dot?: boolean
}

export function Badge({
  tone = "neutral",
  size = "md",
  shape = "rounded",
  mono,
  dot,
  className,
  children,
  render,
  ...props
}: BadgeProps) {
  return renderElement(
    "span",
    {
      ...props,
      "data-tone": tone,
      "data-size": size,
      "data-shape": shape,
      "data-mono": mono ? "" : undefined,
      className: cx("pp-badge", typeof className === "string" ? className : undefined),
      children: (
        <>
          {dot && <span className="pp-badge-dot" aria-hidden="true" />}
          {children as ReactNode}
        </>
      ),
    },
    render,
  )
}
