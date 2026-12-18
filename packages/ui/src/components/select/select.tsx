"use client"

import {
  Select as SdkSelect,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import { Check, ChevronDown } from "lucide-react"
import { cx } from "../../lib/cx"

export type SelectOption = string | { value: string; label: string }

export type SelectProps = {
  label: string
  hideLabel?: boolean
  items: readonly SelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  size?: "sm" | "md"
  disabled?: boolean
  name?: string
  required?: boolean
  className?: string
}

export function normalizeOptions(items: readonly SelectOption[]) {
  return items.map((item) => (typeof item === "string" ? { value: item, label: item } : item))
}

export function Select({
  label,
  hideLabel,
  items,
  onValueChange,
  size = "md",
  className,
  placeholder = "Choose one",
  ...options
}: SelectProps) {
  const normalized = normalizeOptions(items)
  return (
    <div className={cx("pp-select", className)} data-size={size}>
      <SdkSelect
        placeholder={placeholder}
        onValueChange={onValueChange ? (value) => onValueChange(value as string | null) : undefined}
        {...options}
      >
        <SelectLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</SelectLabel>
        <SelectTrigger className="pp-select-trigger">
          <SelectValue className="pp-select-value" />
          <ChevronDown className="pp-select-chevron" strokeWidth={1.75} aria-hidden="true" />
        </SelectTrigger>
        <SelectContent className="pp-select-content" sideOffset={6}>
          {normalized.map((item) => (
            <SelectItem key={item.value} value={item.value} className="pp-select-item">
              <SelectItemText>{item.label}</SelectItemText>
              <SelectItemIndicator className="pp-select-item-indicator">
                <Check strokeWidth={1.75} aria-hidden="true" />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </SdkSelect>
    </div>
  )
}
