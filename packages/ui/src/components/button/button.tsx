"use client"

import { Button as SdkButton } from "@ui-sdk/react/button"
import type { ComponentProps } from "react"
import { withClass } from "../../lib/cx"

export type ButtonVariant = "primary" | "secondary" | "ghost" | "cta" | "inverse" | "outline-inverse"
export type ButtonSize = "sm" | "md" | "lg"

export type ButtonProps = ComponentProps<typeof SdkButton> & {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
}

export function Button({ variant = "primary", size = "md", block, className, ...props }: ButtonProps) {
  return (
    <SdkButton
      data-variant={variant}
      data-size={size}
      data-block={block ? "" : undefined}
      className={withClass("pp-button", className)}
      {...props}
    />
  )
}
