"use client"

import {
  Combobox as SdkCombobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox"
import { Check, ChevronDown } from "lucide-react"
import { cx } from "../../lib/cx"
import { normalizeOptions, type SelectOption } from "../select/select"

export type ComboboxProps = {
  label: string
  hideLabel?: boolean
  items: readonly SelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  emptyText?: string
  disabled?: boolean
  name?: string
  className?: string
}

export function Combobox({
  label,
  hideLabel,
  items,
  onValueChange,
  placeholder,
  emptyText = "No matches",
  className,
  ...options
}: ComboboxProps) {
  const normalized = normalizeOptions(items)
  return (
    <div className={cx("pp-combobox", className)}>
      <SdkCombobox
        onValueChange={onValueChange ? (value) => onValueChange(value as string | null) : undefined}
        {...options}
      >
        <ComboboxLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</ComboboxLabel>
        <div className="pp-combobox-control">
          <ComboboxInput className="pp-input pp-combobox-input" placeholder={placeholder} />
          <ComboboxTrigger className="pp-combobox-trigger" aria-label={`Show ${label} options`}>
            <ChevronDown strokeWidth={1.75} aria-hidden="true" />
          </ComboboxTrigger>
        </div>
        <ComboboxContent className="pp-combobox-content" sideOffset={6}>
          <ComboboxEmpty className="pp-combobox-empty">{emptyText}</ComboboxEmpty>
          <ComboboxList>
            {normalized.map((item) => (
              <ComboboxItem key={item.value} value={item.value} className="pp-combobox-item">
                <ComboboxItemText>{item.label}</ComboboxItemText>
                <ComboboxItemIndicator className="pp-combobox-item-indicator">
                  <Check strokeWidth={1.75} aria-hidden="true" />
                </ComboboxItemIndicator>
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </SdkCombobox>
    </div>
  )
}
