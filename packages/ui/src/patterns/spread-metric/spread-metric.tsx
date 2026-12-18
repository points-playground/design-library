import type { ComponentProps } from "react"
import { cx } from "../../lib/cx"
import { Element, type ElementRender } from "../../lib/element"

export type SpreadMetricVariant = "pill" | "inline" | "large"

export type SpreadMetricProps = Omit<ComponentProps<"span">, "children"> & {
  value: number
  currency?: "USD"
  variant?: SpreadMetricVariant
  suffix?: string
  label?: string
  signed?: boolean
  delta?: number
  render?: ElementRender
}

const MINUS = "−"

export function formatMoney(value: number, { signed = false, currency = "USD" }: { signed?: boolean; currency?: string } = {}) {
  const body = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.abs(value))
  if (value < 0) return `${MINUS}${body}`
  if (signed && value > 0) return `+${body}`
  return body
}

function Pill({ value, suffix, tone }: { value: string; suffix?: string; tone: "positive" | "negative" | "neutral" }) {
  return (
    <span className="pp-spread-metric-pill" data-tone={tone}>
      {value}
      {suffix ? ` ${suffix}` : null}
    </span>
  )
}

function toneOf(value: number) {
  return value > 0 ? "positive" : value < 0 ? "negative" : "neutral"
}

export function SpreadMetric({
  value,
  currency = "USD",
  variant = "pill",
  suffix,
  label,
  signed = true,
  delta,
  className,
  render,
  ...props
}: SpreadMetricProps) {
  const hidden = label ? <span className="pp-visually-hidden">{`${label}: `}</span> : null
  if (variant === "large") {
    return (
      <Element tag="span" render={render} className={cx("pp-spread-metric", className)} data-variant="large" {...props}>
        {hidden}
        <span className="pp-spread-metric-amount">{formatMoney(value, { currency })}</span>
        {delta !== undefined && (
          <Pill value={formatMoney(delta, { signed: true, currency })} suffix={suffix} tone={toneOf(delta)} />
        )}
      </Element>
    )
  }
  const text = formatMoney(value, { signed, currency })
  if (variant === "inline") {
    return (
      <Element tag="span" render={render} className={cx("pp-spread-metric", className)} data-variant="inline" data-tone={toneOf(value)} {...props}>
        {hidden}
        {text}
        {suffix ? ` ${suffix}` : null}
      </Element>
    )
  }
  return (
    <Element tag="span" render={render} className={cx("pp-spread-metric", className)} data-variant="pill" {...props}>
      {hidden}
      <Pill value={text} suffix={suffix} tone={toneOf(value)} />
    </Element>
  )
}
