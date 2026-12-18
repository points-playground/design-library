"use client"

import {
  Popover as SdkPopover,
  PopoverArrow,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover"
import type { ComponentProps, ReactElement, ReactNode } from "react"

type ContentProps = ComponentProps<typeof PopoverContent>

export interface PopoverProps {
  trigger: ReactElement
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  side?: ContentProps["side"]
  align?: ContentProps["align"]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof SdkPopover>["onOpenChange"]
}

export function Popover({
  trigger,
  title,
  description,
  children,
  side = "bottom",
  align = "start",
  open,
  defaultOpen,
  onOpenChange,
}: PopoverProps) {
  return (
    <SdkPopover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger render={trigger} />
      <PopoverContent className="pp-popover" side={side} align={align} sideOffset={8} collisionPadding={12}>
        <PopoverArrow className="pp-popover-arrow" />
        <PopoverTitle className="pp-popover-title">{title}</PopoverTitle>
        {description && <PopoverDescription className="pp-popover-description">{description}</PopoverDescription>}
        {children && <div className="pp-popover-body">{children}</div>}
      </PopoverContent>
    </SdkPopover>
  )
}
