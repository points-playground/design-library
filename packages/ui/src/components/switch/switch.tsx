"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Switch as SdkSwitch, SwitchThumb } from "@ui-sdk/react/switch"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type SwitchProps = {
  label: string
  description?: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  name?: string
  className?: string
}

export function Switch({ label, description, onCheckedChange, disabled, className, ...options }: SwitchProps) {
  return (
    <Field disabled={disabled} className={cx("pp-switch-field", className)}>
      <span className="pp-switch-text">
        <FieldLabel className="pp-switch-label">{label}</FieldLabel>
        {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      </span>
      <SdkSwitch
        className="pp-switch"
        disabled={disabled}
        onCheckedChange={onCheckedChange ? (checked) => onCheckedChange(checked) : undefined}
        {...options}
      >
        <SwitchThumb className="pp-switch-thumb" />
      </SdkSwitch>
    </Field>
  )
}
