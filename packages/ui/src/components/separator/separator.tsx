import { Separator as SdkSeparator } from "@ui-sdk/react/separator"
import type { ComponentProps } from "react"
import { withClass } from "../../lib/cx"

export type SeparatorProps = ComponentProps<typeof SdkSeparator> & {
  variant?: "hairline" | "double" | "strong"
}

export function Separator({ variant = "hairline", className, ...props }: SeparatorProps) {
  return <SdkSeparator data-variant={variant} className={withClass("pp-separator", className)} {...props} />
}
