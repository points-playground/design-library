"use client"

import { Tabs as SdkTabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export interface TabItem {
  value: string
  label: ReactNode
  content: ReactNode
  disabled?: boolean
}

export interface TabsProps {
  items: readonly TabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  "aria-label": string
  variant?: "underline" | "pill"
  className?: string
}

export function Tabs({ items, value, defaultValue, onValueChange, variant = "underline", className, ...props }: TabsProps) {
  return (
    <SdkTabs
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange?.(next)
      }}
      data-variant={variant}
      className={cx("pp-tabs", className)}
    >
      <TabsList aria-label={props["aria-label"]} className="pp-tabs-list">
        {items.map((item) => (
          <TabsTab key={item.value} value={item.value} disabled={item.disabled} className="pp-tabs-tab">
            {item.label}
          </TabsTab>
        ))}
        <TabsIndicator className="pp-tabs-indicator" />
      </TabsList>
      {items.map((item) => (
        <TabsPanel key={item.value} value={item.value} className="pp-tabs-panel">
          {item.content}
        </TabsPanel>
      ))}
    </SdkTabs>
  )
}
