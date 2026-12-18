"use client"

import { Tooltip as SdkTooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip"
import type { ComponentProps, ReactElement } from "react"

type ContentProps = ComponentProps<typeof TooltipContent>

export interface TooltipProps {
  content: string
  children: ReactElement
  side?: ContentProps["side"]
  delay?: number
  type?: ComponentProps<typeof SdkTooltip>["type"]
}

export function Tooltip({ content, children, side = "top", delay = 400, type }: TooltipProps) {
  return (
    <SdkTooltip delay={delay} type={type}>
      <TooltipTrigger render={children} />
      <TooltipContent className="pp-tooltip" side={side} sideOffset={6} collisionPadding={8}>
        {content}
      </TooltipContent>
    </SdkTooltip>
  )
}
