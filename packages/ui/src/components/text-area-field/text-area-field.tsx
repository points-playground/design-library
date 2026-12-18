"use client"

import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { Textarea } from "@ui-sdk/react/textarea"
import type { ComponentProps, ReactNode } from "react"
import { cx } from "../../lib/cx"

type TextareaProps = ComponentProps<typeof Textarea>

export type TextAreaFieldProps = Omit<
  TextareaProps,
  "value" | "defaultValue" | "onValueChange" | "className" | "children"
> & {
  label: string
  description?: ReactNode
  error?: string
  hideLabel?: boolean
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}

export function TextAreaField({
  label,
  description,
  error,
  hideLabel,
  onValueChange,
  name,
  disabled,
  rows = 4,
  className,
  ...props
}: TextAreaFieldProps) {
  return (
    <Field name={name} disabled={disabled} invalid={error ? true : undefined} className={cx("pp-field", className)}>
      <FieldLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</FieldLabel>
      <Textarea
        className="pp-textarea pp-text-area-field"
        rows={rows}
        onValueChange={onValueChange ? (value) => onValueChange(value) : undefined}
        {...props}
      />
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      {error && (
        <FieldError match className="pp-field-error">
          {error}
        </FieldError>
      )}
    </Field>
  )
}
