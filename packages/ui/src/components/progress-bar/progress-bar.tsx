"use client"

import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress"
import type { ComponentProps } from "react"
import { cx } from "../../lib/cx"

export interface ProgressBarProps {
  value: number | null
  label?: string
  hideLabel?: boolean
  "aria-label"?: string
  showValue?: boolean
  tone?: "accent" | "inverse"
  min?: number
  max?: number
  format?: ComponentProps<typeof Progress>["format"]
  className?: string
}

export function ProgressBar({
  value,
  label,
  hideLabel,
  showValue,
  tone = "accent",
  min,
  max,
  format,
  className,
  ...props
}: ProgressBarProps) {
  const visibleLabel = label && !hideLabel
  return (
    <Progress
      value={value}
      min={min}
      max={max}
      format={format}
      aria-label={visibleLabel ? undefined : (props["aria-label"] ?? label)}
      data-tone={tone}
      className={cx("pp-progress", className)}
    >
      {(visibleLabel || showValue) && (
        <div className="pp-progress-head">
          {visibleLabel && <ProgressLabel className="pp-progress-label">{label}</ProgressLabel>}
          {showValue && <ProgressValue className="pp-progress-value" />}
        </div>
      )}
      <ProgressTrack className="pp-progress-track">
        <ProgressIndicator className="pp-progress-indicator" />
      </ProgressTrack>
    </Progress>
  )
}
