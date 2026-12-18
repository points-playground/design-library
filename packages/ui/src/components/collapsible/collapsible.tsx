"use client"

import { Collapsible as SdkCollapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible"
import { ChevronDown } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"
import { cx } from "../../lib/cx"

export type CollapsibleVariant = "plain" | "bordered"

export interface CollapsibleProps {
  trigger: ReactNode
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof SdkCollapsible>["onOpenChange"]
  variant?: CollapsibleVariant
  disabled?: boolean
  className?: string
}

export function Collapsible({
  trigger,
  children,
  open,
  defaultOpen,
  onOpenChange,
  variant = "plain",
  disabled,
  className,
}: CollapsibleProps) {
  return (
    <SdkCollapsible
      className={cx("pp-collapsible", className)}
      data-variant={variant}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      disabled={disabled}
    >
      <CollapsibleTrigger className="pp-collapsible-trigger">
        <span className="pp-collapsible-label">{trigger}</span>
        <ChevronDown aria-hidden="true" strokeWidth={1.75} />
      </CollapsibleTrigger>
      <CollapsiblePanel className="pp-collapsible-panel">
        <div className="pp-collapsible-content">{children}</div>
      </CollapsiblePanel>
    </SdkCollapsible>
  )
}
