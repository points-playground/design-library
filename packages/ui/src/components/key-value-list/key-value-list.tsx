import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export interface KeyValueItem {
  id?: string
  label: ReactNode
  value: ReactNode
  emphasis?: boolean
}

export type KeyValueListProps = Omit<PartProps<"dl">, "children" | "className"> & {
  className?: string
  items: readonly KeyValueItem[]
  align?: "start" | "end"
  mono?: boolean
  tone?: "default" | "inverse"
  density?: "comfortable" | "compact"
}

export function KeyValueList({
  items,
  align = "end",
  mono,
  tone = "default",
  density = "comfortable",
  className,
  render,
  ...props
}: KeyValueListProps) {
  return renderElement(
    "dl",
    {
      ...props,
      className: cx("pp-key-value-list", className),
      "data-align": align,
      "data-tone": tone,
      "data-density": density,
      "data-mono": mono ? "" : undefined,
      children: items.map((item, index) => (
        <div
          key={item.id ?? (typeof item.label === "string" ? item.label : index)}
          className="pp-key-value-row"
          data-emphasis={item.emphasis ? "" : undefined}
        >
          <dt className="pp-key-value-label">{item.label}</dt>
          <dd className="pp-key-value-value">{item.value}</dd>
        </div>
      )),
    },
    render,
  )
}
