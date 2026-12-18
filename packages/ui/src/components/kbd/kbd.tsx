import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { Fragment } from "react"
import { cx } from "../../lib/cx"

export type KbdSize = "sm" | "md"

export type KbdProps = PartProps<"kbd"> & {
  size?: KbdSize
}

export function Kbd({ size = "md", className, render, ...props }: KbdProps) {
  return renderElement(
    "kbd",
    { ...props, "data-size": size, className: cx("pp-kbd", typeof className === "string" ? className : undefined) },
    render,
  )
}

export interface KbdComboProps {
  keys: readonly string[]
  size?: KbdSize
  className?: string
}

export function KbdCombo({ keys, size = "md", className }: KbdComboProps) {
  return (
    <kbd className={cx("pp-kbd-combo", className)} data-size={size}>
      {keys.map((key, index) => (
        <Fragment key={`${key}-${index}`}>
          {index > 0 && (
            <span className="pp-kbd-plus" aria-hidden="true">
              +
            </span>
          )}
          <Kbd size={size}>{key}</Kbd>
        </Fragment>
      ))}
    </kbd>
  )
}
