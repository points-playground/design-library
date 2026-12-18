"use client"

import { createParts, type PartProps } from "@ui-sdk/react/primitive"
import { useLayoutEffect, useRef, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import {
  priceRateGrid,
  type PriceRateGridOptions,
  type RateNight,
} from "../../primitives/price-rate-grid"

const parts = createParts(priceRateGrid, {
  root: "div",
  list: "div",
  night: "div",
  summary: "div",
})

export const PriceRateGridRoot = parts.Root
export const PriceRateGridList = parts.List
export const PriceRateGridNight = parts.Night
export const PriceRateGridSummary = parts.Summary

const statusLabel: Record<RateNight["status"], string | null> = {
  open: null,
  peak: "Peak",
  booked: "Booked",
  repair: "Dock repair",
}

export type PriceRateGridProps = Omit<PriceRateGridOptions, "nights"> & {
  nights: readonly RateNight[]
  "aria-label": string
  currency?: string
  locale?: string
  showSummary?: boolean
  summaryLabel?: (nights: number, total: string) => ReactNode
  className?: string
} & Omit<PartProps<"div">, "defaultValue" | "className" | "children">

export function PriceRateGrid({
  nights,
  value,
  defaultValue,
  onValueChange,
  currency = "USD",
  locale = "en-US",
  showSummary = true,
  summaryLabel = (count, total) => (count === 0 ? "Choose your nights" : `${count} ${count === 1 ? "night" : "nights"}, ${total}`),
  className,
  "aria-label": label,
  ...props
}: PriceRateGridProps) {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 })
  const listRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const list = listRef.current
    const first = list?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!list || !first) return
    const offset = first.getBoundingClientRect().left - list.getBoundingClientRect().left
    if (offset > list.clientWidth - first.offsetWidth) list.scrollLeft += offset - 16
  }, [])
  return (
    <parts.Root
      nights={nights}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      className={cx("pp-price-rate-grid", className)}
      {...props}
    >
      <parts.List ref={listRef} aria-label={label} className="pp-price-rate-grid-list">
        {nights.map((night) => (
          <parts.Night key={night.date} value={night.date} className="pp-price-rate-grid-night">
            <span className="pp-price-rate-grid-day">
              <span className="pp-price-rate-grid-weekday">{night.weekday}</span>{" "}
              <span className="pp-price-rate-grid-date">{night.day}</span>
            </span>{" "}
            <span className="pp-price-rate-grid-price pp-mono">
              {statusLabel[night.status] && night.status !== "peak" ? statusLabel[night.status] : money.format(night.price)}
            </span>
            {night.status === "peak" && " "}
            {night.status === "peak" && <span className="pp-price-rate-grid-tag">Peak</span>}
          </parts.Night>
        ))}
      </parts.List>
      {showSummary && (
        <parts.Summary className="pp-price-rate-grid-summary">
          {({ nights: count, total }) => summaryLabel(count, money.format(total))}
        </parts.Summary>
      )}
    </parts.Root>
  )
}
