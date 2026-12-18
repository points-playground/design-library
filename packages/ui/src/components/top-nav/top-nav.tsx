"use client"

import { Search } from "lucide-react"
import { useState, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Button } from "../button/button"
import { Separator } from "../separator/separator"

export type TopNavLayout = "underline" | "dark-pill" | "search-pill" | "masthead"

export interface TopNavLink {
  value: string
  label: string
}

export interface TopNavSearch {
  segments: readonly { label: string; value: string }[]
  onSearch?: () => void
  onSegmentPress?: (label: string) => void
  label?: string
}

export interface TopNavProps {
  layout: TopNavLayout
  brand: string
  links: readonly TopNavLink[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  meta?: ReactNode
  actions?: ReactNode
  search?: TopNavSearch
  "aria-label"?: string
  className?: string
}

export function TopNav({
  layout,
  brand,
  links,
  value,
  defaultValue,
  onValueChange,
  meta,
  actions,
  search,
  className,
  ...props
}: TopNavProps) {
  const [ownValue, setOwnValue] = useState(defaultValue ?? links[0]?.value)
  const active = value ?? ownValue
  const select = (next: string) => {
    if (value === undefined) setOwnValue(next)
    onValueChange?.(next)
  }

  const nav = links.length > 0 && (
    <nav aria-label={props["aria-label"] ?? `${brand} sections`} className="pp-topnav-links">
      {links.map((link) => (
        <Button
          key={link.value}
          variant="ghost"
          className="pp-topnav-link"
          aria-current={link.value === active ? "page" : undefined}
          onClick={() => select(link.value)}
        >
          {link.label}
        </Button>
      ))}
    </nav>
  )

  const brandMark = (
    <span className="pp-topnav-brand">
      <span className="pp-topnav-mark" aria-hidden="true" />
      <span className="pp-topnav-name">{brand}</span>
    </span>
  )

  const searchPill = search && (
    <search className="pp-topnav-search" aria-label={search.label ?? "Search"}>
      {search.segments.map((segment, index) => (
        <Button
          key={segment.label}
          variant="ghost"
          className="pp-topnav-segment"
          data-first={index === 0 ? "" : undefined}
          onClick={() => search.onSegmentPress?.(segment.label)}
        >
          <span className="pp-topnav-segment-label">{segment.label}</span>{" "}
          <span className="pp-topnav-segment-value">{segment.value}</span>
        </Button>
      ))}
      <Button variant="primary" className="pp-topnav-orb" aria-label={search.label ?? "Search"} onClick={() => search.onSearch?.()}>
        <Search aria-hidden="true" strokeWidth={1.75} />
      </Button>
    </search>
  )

  if (layout === "masthead") {
    return (
      <header data-layout={layout} className={cx("pp-topnav", className)}>
        <div className="pp-topnav-utility">
          <div className="pp-topnav-meta">{meta}</div>
          <div className="pp-topnav-actions">{actions}</div>
        </div>
        <Separator decorative />
        <div className="pp-topnav-masthead">
          <span className="pp-topnav-wordmark">{brand}</span>
          {nav}
        </div>
        <Separator decorative variant="double" />
      </header>
    )
  }

  return (
    <header data-layout={layout} className={cx("pp-topnav", className)}>
      {layout === "underline" && <div className="pp-topnav-strip" aria-hidden="true" />}
      <div className="pp-topnav-bar">
        <div className="pp-topnav-start">
          {brandMark}
          {layout === "underline" && nav}
        </div>
        {layout === "dark-pill" && nav}
        {layout === "search-pill" && (searchPill || nav)}
        <div className="pp-topnav-end">
          {meta && <div className="pp-topnav-meta">{meta}</div>}
          {actions && <div className="pp-topnav-actions">{actions}</div>}
        </div>
      </div>
    </header>
  )
}
