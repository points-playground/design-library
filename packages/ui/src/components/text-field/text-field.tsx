"use client"

import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { Input, InputGroup } from "@ui-sdk/react/input"
import type { ComponentProps, ReactNode } from "react"
import { cx } from "../../lib/cx"

type InputProps = ComponentProps<typeof Input>

export type TextFieldProps = Omit<InputProps, "value" | "defaultValue" | "onValueChange" | "className" | "children"> & {
  label: string
  description?: ReactNode
  error?: string
  hideLabel?: boolean
  icon?: ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}

export function TextField({
  label,
  description,
  error,
  hideLabel,
  icon,
  onValueChange,
  name,
  disabled,
  className,
  ...inputProps
}: TextFieldProps) {
  const input = (
    <Input
      className="pp-input"
      onValueChange={onValueChange ? (value) => onValueChange(value) : undefined}
      {...inputProps}
    />
  )
  return (
    <Field
      name={name}
      disabled={disabled}
      invalid={error ? true : undefined}
      className={cx("pp-field", className)}
    >
      <FieldLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</FieldLabel>
      {icon ? (
        <InputGroup className="pp-input-group">
          <span className="pp-input-icon" aria-hidden="true">
            {icon}
          </span>
          {input}
        </InputGroup>
      ) : (
        input
      )}
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      {error && (
        <FieldError match className="pp-field-error">
          {error}
        </FieldError>
      )}
    </Field>
  )
}
