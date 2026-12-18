"use client"

import { Menu, MenuContent, MenuItem, MenuItemIcon, MenuSeparator, MenuTrigger } from "@ui-sdk/react/menu"
import { MoreHorizontal, type LucideIcon } from "lucide-react"
import type { ComponentProps, ReactElement } from "react"
import { Button } from "../button/button"

export type DropdownMenuItem =
  | {
      type?: "item"
      value: string
      label: string
      icon?: LucideIcon
      destructive?: boolean
      shortcut?: string
      disabled?: boolean
    }
  | { type: "separator"; id: string }

type ContentProps = ComponentProps<typeof MenuContent>

export interface DropdownMenuProps {
  items: readonly DropdownMenuItem[]
  triggerLabel?: string
  triggerAriaLabel?: string
  trigger?: ReactElement
  onAction?: (value: string) => void
  side?: ContentProps["side"]
  align?: ContentProps["align"]
}

export function DropdownMenu({
  items,
  triggerLabel,
  triggerAriaLabel,
  trigger,
  onAction,
  side = "bottom",
  align = "end",
}: DropdownMenuProps) {
  const triggerElement =
    trigger ??
    (triggerLabel ? (
      <Button variant="secondary" aria-label={triggerAriaLabel} />
    ) : (
      <Button variant="ghost" size="sm" className="pp-dropdown-menu-icon-trigger" aria-label={triggerAriaLabel} />
    ))
  return (
    <Menu onAction={(value) => onAction?.(String(value))}>
      <MenuTrigger render={triggerElement}>
        {triggerLabel ? <span>{triggerLabel}</span> : <MoreHorizontal aria-hidden="true" strokeWidth={1.75} />}
      </MenuTrigger>
      <MenuContent className="pp-dropdown-menu" side={side} align={align} sideOffset={6} collisionPadding={12}>
        {items.map((item) =>
          item.type === "separator" ? (
            <MenuSeparator key={item.id} className="pp-dropdown-menu-separator" />
          ) : (
            <MenuItem
              key={item.value}
              value={item.value}
              destructive={item.destructive}
              shortcut={item.shortcut}
              disabled={item.disabled}
              className="pp-dropdown-menu-item"
            >
              {item.icon && (
                <MenuItemIcon className="pp-dropdown-menu-item-icon">
                  <item.icon aria-hidden="true" strokeWidth={1.75} />
                </MenuItemIcon>
              )}
              {item.label}
            </MenuItem>
          ),
        )}
      </MenuContent>
    </Menu>
  )
}
