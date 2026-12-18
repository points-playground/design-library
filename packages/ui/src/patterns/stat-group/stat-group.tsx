"use client"

import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { createContext, useContext, type HTMLAttributes, type ReactNode } from "react"
import { cx } from "../../lib/cx"

export type StatTone = "default" | "positive" | "accent"
export type StatSize = "sm" | "md" | "lg"

export interface StatItem {
  id: string
  label: ReactNode
  value: ReactNode
  hint?: ReactNode
  tone?: StatTone
}

const InGroup = createContext(false)

export type StatTileProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  label: ReactNode
  value: ReactNode
  hint?: ReactNode
  tone?: StatTone
  size?: StatSize
}

export function StatTile({ label, value, hint, tone = "default", size, className, ...props }: StatTileProps) {
  const inGroup = useContext(InGroup)
  const Tag = inGroup ? "div" : "dl"
  return (
    <Tag {...props} className={cx("pp-stat-tile", className)} data-tone={tone} data-size={size}>
      <dt className="pp-stat-tile-label">{label}</dt>
      <dd className="pp-stat-tile-value">{value}</dd>
      {hint ? <dd className="pp-stat-tile-hint">{hint}</dd> : null}
    </Tag>
  )
}

export type StatGroupProps = Omit<PartProps<"div">, "children" | "className"> & {
  items: readonly StatItem[]
  onDark?: boolean
  size?: StatSize
  className?: string
}

export function StatGroup({ items, onDark, size = "md", className, render, ...props }: StatGroupProps) {
  return renderElement(
    "div",
    {
      role: props["aria-label"] || props["aria-labelledby"] ? "group" : undefined,
      ...props,
      className: cx("pp-stat-group", className),
      "data-size": size,
      "data-on-dark": onDark ? "" : undefined,
      children: (
        <InGroup.Provider value={true}>
          <dl className="pp-stat-group-list">
            {items.map((item) => (
              <StatTile key={item.id} label={item.label} value={item.value} hint={item.hint} tone={item.tone} />
            ))}
          </dl>
        </InGroup.Provider>
      ),
    },
    render,
  )
}
