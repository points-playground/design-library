"use client"

import { Button as SdkButton } from "@ui-sdk/react/button"
import { ChevronRight } from "lucide-react"
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Link } from "../link/link"

export interface BreadcrumbItem {
  label: ReactNode
  href?: string
  onClick?: () => void
}

export type BreadcrumbProps = Omit<ComponentProps<"nav">, "children"> & {
  items: readonly BreadcrumbItem[]
  maxItems?: number
}

const TRUNCATE_AT = 24

function Label({ label }: { label: ReactNode }) {
  const title = typeof label === "string" && label.length > TRUNCATE_AT ? label : undefined
  return (
    <span className="pp-breadcrumb-label" title={title}>
      {label}
    </span>
  )
}

function Crumb({ item }: { item: BreadcrumbItem }) {
  if (item.href) {
    return (
      <Link className="pp-breadcrumb-link" variant="subtle" href={item.href} onClick={item.onClick}>
        <Label label={item.label} />
      </Link>
    )
  }
  if (item.onClick) {
    const onClick = item.onClick
    return (
      <SdkButton className="pp-link pp-breadcrumb-link pp-breadcrumb-button" data-variant="subtle" onClick={() => onClick()}>
        <Label label={item.label} />
      </SdkButton>
    )
  }
  return <Label label={item.label} />
}

export function Breadcrumb({ items, maxItems, className, "aria-label": ariaLabel = "Breadcrumb", ...props }: BreadcrumbProps) {
  const [expanded, setExpanded] = useState(false)
  const [focusRevealed, setFocusRevealed] = useState(false)
  const revealed = useRef<HTMLLIElement>(null)
  const collapse = !expanded && maxItems !== undefined && maxItems >= 2 && items.length > maxItems
  const hidden = collapse ? items.length - maxItems : 0
  const tail = collapse ? items.slice(items.length - (maxItems - 1)) : items.slice(1)
  const last = items.length - 1

  useEffect(() => {
    if (!focusRevealed) return
    setFocusRevealed(false)
    revealed.current?.querySelector<HTMLElement>("a, button")?.focus()
  }, [focusRevealed])

  const separator = <ChevronRight className="pp-breadcrumb-separator" aria-hidden="true" strokeWidth={1.75} />

  return (
    <nav {...props} aria-label={ariaLabel} className={cx("pp-breadcrumb", className)}>
      <ol className="pp-breadcrumb-list">
        {items.length > 0 && (
          <li className="pp-breadcrumb-item">
            {last === 0 ? (
              <span className="pp-breadcrumb-current" aria-current="page">
                <Label label={items[0].label} />
              </span>
            ) : (
              <Crumb item={items[0]} />
            )}
          </li>
        )}
        {collapse && (
          <li className="pp-breadcrumb-item">
            {separator}
            <SdkButton
              className="pp-breadcrumb-ellipsis"
              aria-label={`Show ${hidden} more ${hidden === 1 ? "level" : "levels"}`}
              onClick={() => {
                setExpanded(true)
                setFocusRevealed(true)
              }}
            >
              <span aria-hidden="true">…</span>
            </SdkButton>
          </li>
        )}
        {tail.map((item, offset) => {
          const index = items.length - tail.length + offset
          return (
            <li key={index} className="pp-breadcrumb-item" ref={index === 1 ? revealed : undefined}>
              {separator}
              {index === last ? (
                <span className="pp-breadcrumb-current" aria-current="page">
                  <Label label={item.label} />
                </span>
              ) : (
                <Crumb item={item} />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
