"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import {
  Slider as SdkSlider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type SliderProps = {
  label: string
  description?: ReactNode
  value?: number | number[]
  defaultValue?: number | number[]
  onValueChange?: (value: number | number[]) => void
  min?: number
  max?: number
  step?: number
  format?: Intl.NumberFormatOptions
  thumbLabels?: readonly string[]
  disabled?: boolean
  name?: string
  className?: string
}

export function Slider({
  label,
  description,
  onValueChange,
  thumbLabels,
  disabled,
  className,
  value,
  defaultValue,
  ...options
}: SliderProps) {
  const initial = value ?? defaultValue ?? 0
  const count = Array.isArray(initial) ? initial.length : 1
  return (
    <Field disabled={disabled} className={cx("pp-field pp-slider-field", className)}>
      <div className="pp-slider-head">
        <FieldLabel className="pp-field-label">{label}</FieldLabel>
      </div>
      <SdkSlider
        className="pp-slider"
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
        {...options}
      >
        <SliderValue className="pp-slider-value" />
        <SliderControl className="pp-slider-control">
          <SliderTrack className="pp-slider-track">
            <SliderIndicator className="pp-slider-indicator" />
            {Array.from({ length: count }, (_, index) => (
              <SliderThumb
                key={thumbLabels?.[index] ?? `thumb-${index}`}
                index={index}
                className="pp-slider-thumb"
                aria-label={count > 1 ? (thumbLabels?.[index] ?? `${label} ${index + 1}`) : undefined}
              />
            ))}
          </SliderTrack>
        </SliderControl>
      </SdkSlider>
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
    </Field>
  )
}
