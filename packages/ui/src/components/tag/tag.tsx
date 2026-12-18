"use client"

import { Button as SdkButton } from "@ui-sdk/react/button"
import { X, type LucideIcon } from "lucide-react"
import { Children, type ComponentProps, type KeyboardEvent, type MouseEvent, type ReactNode } from "react"
import { cx } from "../../lib/cx"

export type TagTone = "neutral" | "accent" | "highlight"

export type TagProps = Omit<ComponentProps<"span">, "onClick" | "children"> & {
  children: ReactNode
  onRemove?: () => void
  removeLabel?: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
  selected?: boolean
  tone?: TagTone
  size?: "sm" | "md"
  icon?: LucideIcon
  disabled?: boolean
}

function labelText(children: ReactNode) {
  return Children.toArray(children)
    .filter((child) => typeof child === "string" || typeof child === "number")
    .join("")
    .trim()
}

export function Tag({
  children,
  onRemove,
  removeLabel,
  onClick,
  selected,
  tone = "neutral",
  size = "md",
  icon: Icon,
  disabled,
  className,
  onKeyDown,
  ...props
}: TagProps) {
  const content = (
    <>
      {Icon && <Icon className="pp-tag-icon" aria-hidden="true" strokeWidth={1.75} />}
      <span className="pp-tag-label">{children}</span>
    </>
  )
  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || !onRemove || disabled) return
    if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault()
      onRemove()
    }
  }
  return (
    <span
      {...props}
      className={cx("pp-tag", className)}
      data-tone={tone}
      data-size={size}
      data-selected={selected ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      data-interactive={onClick ? "" : undefined}
      data-removable={onRemove ? "" : undefined}
      onKeyDown={handleKeyDown}
    >
      {onClick ? (
        <SdkButton
          className="pp-tag-main"
          aria-pressed={selected === undefined ? undefined : selected}
          disabled={disabled}
          onClick={(event) => onClick(event)}
        >
          {content}
        </SdkButton>
      ) : (
        <span className="pp-tag-main">{content}</span>
      )}
      {onRemove && (
        <SdkButton
          className="pp-tag-remove"
          aria-label={`Remove ${removeLabel ?? (labelText(children) || "tag")}`}
          disabled={disabled}
          onClick={() => onRemove()}
        >
          <X aria-hidden="true" strokeWidth={1.75} />
        </SdkButton>
      )}
    </span>
  )
}

export type TagGroupProps = Omit<ComponentProps<"ul">, "aria-label"> & {
  "aria-label": string
}

export function TagGroup({ className, children, ...props }: TagGroupProps) {
  return (
    <ul {...props} className={cx("pp-tag-group", className)}>
      {Children.toArray(children).map((child, index) => (
        <li key={typeof child === "object" && child && "key" in child && child.key != null ? child.key : index}>{child}</li>
      ))}
    </ul>
  )
}
