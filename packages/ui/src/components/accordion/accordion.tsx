"use client"

import {
  Accordion as SdkAccordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion"
import { ChevronDown } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

export interface AccordionEntry {
  value: string
  title: ReactNode
  content: ReactNode
  disabled?: boolean
}

type RootProps = ComponentProps<typeof SdkAccordion>

export interface AccordionProps {
  items: readonly AccordionEntry[]
  multiple?: boolean
  defaultValue?: string[]
  value?: string[]
  onValueChange?: RootProps["onValueChange"]
  "aria-label"?: string
  headingLevel?: 2 | 3 | 4
}

export function Accordion({
  items,
  multiple,
  defaultValue,
  value,
  onValueChange,
  "aria-label": ariaLabel,
  headingLevel = 3,
}: AccordionProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <SdkAccordion
      className="pp-accordion"
      multiple={multiple}
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      aria-label={ariaLabel}
    >
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} disabled={item.disabled} className="pp-accordion-item">
          <AccordionHeader className="pp-accordion-header" render={<Heading />}>
            <AccordionTrigger className="pp-accordion-trigger">
              <span>{item.title}</span>
              <ChevronDown aria-hidden="true" strokeWidth={1.75} />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="pp-accordion-panel">
            <div className="pp-accordion-content">{item.content}</div>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </SdkAccordion>
  )
}
