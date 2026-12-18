"use client"

import { Checkbox as SdkCheckbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Check, Minus } from "lucide-react"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"
import { normalizeOptions, type SelectOption } from "../select/select"

function Box({ value, ...props }: { value?: string; disabled?: boolean; checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; name?: string }) {
  const { onCheckedChange, ...rest } = props
  return (
    <SdkCheckbox
      className="pp-checkbox"
      value={value}
      onCheckedChange={onCheckedChange ? (checked) => onCheckedChange(checked === true) : undefined}
      {...rest}
    >
      {({ indeterminate }) => (
        <CheckboxIndicator className="pp-checkbox-indicator">
          {indeterminate ? <Minus strokeWidth={1.75} aria-hidden="true" /> : <Check strokeWidth={1.75} aria-hidden="true" />}
        </CheckboxIndicator>
      )}
    </SdkCheckbox>
  )
}

export type CheckboxProps = {
  label: string
  description?: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  name?: string
  className?: string
}

export function Checkbox({ label, description, disabled, className, ...options }: CheckboxProps) {
  return (
    <Field disabled={disabled} className={cx("pp-checkbox-field", className)}>
      <Box disabled={disabled} {...options} />
      <span className="pp-checkbox-text">
        <FieldLabel className="pp-checkbox-label">{label}</FieldLabel>
        {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      </span>
    </Field>
  )
}

export type CheckboxGroupFieldProps = {
  label: string
  description?: ReactNode
  items: readonly SelectOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  disabled?: boolean
  name?: string
  className?: string
}

export function CheckboxGroupField({
  label,
  description,
  items,
  onValueChange,
  disabled,
  className,
  ...options
}: CheckboxGroupFieldProps) {
  return (
    <Field disabled={disabled} className={cx("pp-field pp-checkbox-group-field", className)}>
      <FieldLabel className="pp-field-label">{label}</FieldLabel>
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      <CheckboxGroup
        className="pp-checkbox-group"
        disabled={disabled}
        onValueChange={onValueChange ? (value) => onValueChange([...value]) : undefined}
        {...options}
      >
        {normalizeOptions(items).map((item) => (
          <label key={item.value} className="pp-checkbox-option">
            <Box value={item.value} />
            <span>{item.label}</span>
          </label>
        ))}
      </CheckboxGroup>
    </Field>
  )
}
