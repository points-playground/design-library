import { renderElement } from "@ui-sdk/react/primitive"
import type { CSSProperties, ReactNode } from "react"
import { cx } from "../../lib/cx"

export type SkeletonShape = "text" | "rect" | "circle"

export interface SkeletonProps {
  shape?: SkeletonShape
  width?: number | string
  height?: number | string
  lines?: number
  className?: string
}

function size(value: number | string | undefined) {
  return typeof value === "number" ? `${value}px` : value
}

export function Skeleton({ shape = "text", width, height, lines = 1, className }: SkeletonProps) {
  const style: CSSProperties = { width: size(width), height: size(height) }
  if (shape === "circle" && width !== undefined && height === undefined) style.height = size(width)
  if (shape === "text" && lines > 1) {
    return renderElement("span", {
      "aria-hidden": "true",
      "data-shape": "lines",
      className: cx("pp-skeleton-lines", className),
      style: { width: size(width) },
      children: Array.from({ length: lines }, (_, line) => (
        <span
          key={line}
          className="pp-skeleton"
          data-shape="text"
          style={{ height: size(height), width: line === lines - 1 ? "60%" : undefined }}
        />
      )),
    })
  }
  return renderElement("span", {
    "aria-hidden": "true",
    "data-shape": shape,
    className: cx("pp-skeleton", className),
    style,
  })
}

export interface SkeletonGroupProps {
  label: string
  children: ReactNode
  className?: string
}

export function SkeletonGroup({ label, children, className }: SkeletonGroupProps) {
  return (
    <div className={cx("pp-skeleton-group", className)} aria-busy="true">
      <span className="pp-visually-hidden">Loading {label}</span>
      {children}
    </div>
  )
}
