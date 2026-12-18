"use client"

import {
  SegmentedControl as SdkSegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control"
import { cx } from "../../lib/cx"

export type SegmentedItem = string | { value: string; label: string; disabled?: boolean }

export interface SegmentedControlProps {
  items: readonly SegmentedItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  "aria-label": string
  size?: "sm" | "md"
  tone?: "light" | "dark"
  disabled?: boolean
  name?: string
  className?: string
}

function normalize(item: SegmentedItem) {
  return typeof item === "string" ? { value: item, label: item, disabled: false } : item
}

export function SegmentedControl({
  items,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  tone = "light",
  disabled,
  name,
  className,
  ...props
}: SegmentedControlProps) {
  return (
    <SdkSegmentedControl
      aria-label={props["aria-label"]}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next !== null && next !== undefined) onValueChange?.(next)
      }}
      disabled={disabled}
      name={name}
      data-size={size}
      data-tone={tone}
      className={cx("pp-segmented", className)}
    >
      <SegmentedControlIndicator className="pp-segmented-indicator" />
      {items.map(normalize).map((item) => (
        <SegmentedControlItem
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          className="pp-segmented-item"
        >
          {item.label}
        </SegmentedControlItem>
      ))}
    </SdkSegmentedControl>
  )
}
