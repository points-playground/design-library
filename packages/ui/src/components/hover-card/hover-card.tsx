"use client"

import { HoverCard as SdkHoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/react/hover-card"
import type { ComponentProps, ReactElement, ReactNode } from "react"

type ContentProps = ComponentProps<typeof HoverCardContent>

export interface HoverCardProps {
  trigger: ReactElement
  children: ReactNode
  side?: ContentProps["side"]
  align?: ContentProps["align"]
  openDelay?: number
  closeDelay?: number
  width?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof SdkHoverCard>["onOpenChange"]
}

export function HoverCard({
  trigger,
  children,
  side = "bottom",
  align = "start",
  openDelay = 500,
  closeDelay = 250,
  width = 320,
  open,
  defaultOpen,
  onOpenChange,
}: HoverCardProps) {
  return (
    <SdkHoverCard
      delay={openDelay}
      closeDelay={closeDelay}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <HoverCardTrigger render={trigger} />
      <HoverCardContent
        className="pp-hover-card"
        side={side}
        align={align}
        sideOffset={8}
        collisionPadding={12}
        style={{ width: `min(${width}px, calc(100vw - 24px))` }}
      >
        {children}
      </HoverCardContent>
    </SdkHoverCard>
  )
}
