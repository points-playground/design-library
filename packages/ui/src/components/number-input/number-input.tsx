"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import {
  NumberInput as SdkNumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input"
import { Minus, Plus } from "lucide-react"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type NumberInputProps = {
  label: string
  hideLabel?: boolean
  description?: ReactNode
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  format?: Intl.NumberFormatOptions
  disabled?: boolean
  required?: boolean
  name?: string
  className?: string
  block?: boolean
}

export function NumberInput({
  label,
  hideLabel,
  description,
  onValueChange,
  disabled,
  name,
  className,
  block,
  ...options
}: NumberInputProps) {
  return (
    <Field disabled={disabled} className={cx("pp-field pp-number-input", className)} data-block={block ? "" : undefined}>
      <FieldLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</FieldLabel>
      <SdkNumberInput
        name={name}
        disabled={disabled}
        onValueChange={onValueChange ? (value) => onValueChange(value) : undefined}
        {...options}
      >
        <NumberInputGroup className="pp-number-input-group">
          <NumberInputDecrement className="pp-number-input-step" aria-label={`Decrease ${label}`}>
            <Minus strokeWidth={1.75} aria-hidden="true" />
          </NumberInputDecrement>
          <NumberInputControl className="pp-number-input-control" />
          <NumberInputIncrement className="pp-number-input-step" aria-label={`Increase ${label}`}>
            <Plus strokeWidth={1.75} aria-hidden="true" />
          </NumberInputIncrement>
        </NumberInputGroup>
      </SdkNumberInput>
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
    </Field>
  )
}
