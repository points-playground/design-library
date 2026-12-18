"use client"

import { createParts, type PartProps } from "@ui-sdk/react/primitive"
import { X } from "lucide-react"
import { useId, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { filterBar, type FilterBarOptions, type FilterFacet } from "../../primitives/filter-bar"

const parts = createParts(filterBar, {
  root: "div",
  list: "div",
  chip: "button",
  count: "span",
  clear: "button",
})

export const FilterBarRoot = parts.Root
export const FilterBarList = parts.List
export const FilterBarChip = parts.Chip
export const FilterBarCount = parts.Count
export const FilterBarClear = parts.Clear

export type FilterBarTone = "ink" | "accent"

export type FilterBarProps = Omit<FilterBarOptions, "facets"> & {
  facets: readonly FilterFacet[]
  "aria-label"?: string
  label?: ReactNode
  trailing?: ReactNode
  tone?: FilterBarTone
  clearLabel?: ReactNode
  showClear?: boolean
  className?: string
} & Omit<PartProps<"div">, "defaultValue" | "className" | "children">

export function FilterBar({
  facets,
  value,
  defaultValue,
  onValueChange,
  tone = "ink",
  clearLabel = "Clear all",
  showClear = true,
  label,
  trailing,
  className,
  ...props
}: FilterBarProps) {
  const labelId = useId()
  const named = label !== undefined && !props["aria-label"] ? { "aria-labelledby": labelId } : {}
  return (
    <parts.Root
      facets={facets}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      data-tone={tone}
      className={cx("pp-filter-bar", className)}
      {...named}
      {...props}
    >
      {label !== undefined && (
        <span id={labelId} className="pp-filter-bar-label">
          {label}
        </span>
      )}
      <parts.List className="pp-filter-bar-list">
        {facets.map((facet) => (
          <parts.Chip key={facet.value} value={facet.value} className="pp-filter-bar-chip">
            <span>{facet.label}</span>
            {facet.count !== undefined && (
              <parts.Count className="pp-filter-bar-count pp-mono">{facet.count}</parts.Count>
            )}
          </parts.Chip>
        ))}
      </parts.List>
      {showClear && (
        <parts.Clear className="pp-filter-bar-clear">
          <X aria-hidden="true" strokeWidth={1.75} />
          <span>{clearLabel}</span>
        </parts.Clear>
      )}
      {trailing !== undefined && <div className="pp-filter-bar-trailing">{trailing}</div>}
    </parts.Root>
  )
}
