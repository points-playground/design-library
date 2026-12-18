import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type LinkVariant = "inline" | "standalone" | "subtle"

export type LinkProps = PartProps<"a"> & {
  variant?: LinkVariant
  arrow?: boolean
  external?: boolean
}

export function Link({ variant = "inline", arrow, external, className, children, target, rel, render, ...props }: LinkProps) {
  return renderElement(
    "a",
    {
      ...props,
      target: external ? "_blank" : target,
      rel: external ? "noreferrer" : rel,
      "data-variant": variant,
      "data-external": external ? "" : undefined,
      className: cx("pp-link", typeof className === "string" ? className : undefined),
      children: (
        <>
          <span className="pp-link-text">{children as ReactNode}</span>
          {external ? (
            <>
              <ArrowUpRight className="pp-link-icon" aria-hidden="true" strokeWidth={1.75} />
              <span className="pp-visually-hidden"> (opens in a new tab)</span>
            </>
          ) : (
            arrow &&
            variant === "standalone" && (
              <ArrowRight className="pp-link-icon pp-link-arrow" aria-hidden="true" strokeWidth={1.75} />
            )
          )}
        </>
      ),
    },
    render,
  )
}
