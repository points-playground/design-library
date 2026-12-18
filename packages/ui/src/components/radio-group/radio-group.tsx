"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Radio, RadioGroup as SdkRadioGroup, RadioIndicator } from "@ui-sdk/react/radio"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type RadioItem = { value: string; label: string; description?: string; disabled?: boolean }

export type RadioGroupProps = {
  label: string
  description?: ReactNode
  items: readonly RadioItem[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  orientation?: "vertical" | "horizontal"
  disabled?: boolean
  name?: string
  className?: string
}

export function RadioGroup({
  label,
  description,
  items,
  onValueChange,
  orientation = "vertical",
  disabled,
  value,
  defaultValue,
  className,
  name,
}: RadioGroupProps) {
  return (
    <Field disabled={disabled} className={cx("pp-field pp-radio-group-field", className)}>
      <FieldLabel className="pp-field-label">{label}</FieldLabel>
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      <SdkRadioGroup
        className="pp-radio-group"
        data-orientation={orientation}
        name={name}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
      >
        {items.map((item) => (
          <label key={item.value} className="pp-radio-option" data-has-description={item.description ? "" : undefined}>
            <Radio value={item.value} disabled={item.disabled} className="pp-radio">
              <RadioIndicator className="pp-radio-indicator" />
            </Radio>
            <span className="pp-radio-text">
              <span className="pp-radio-label">{item.label}</span>
              {item.description && <span className="pp-radio-description">{item.description}</span>}
            </span>
          </label>
        ))}
      </SdkRadioGroup>
    </Field>
  )
}
