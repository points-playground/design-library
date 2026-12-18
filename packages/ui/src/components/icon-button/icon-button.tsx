"use client"

import { Button as SdkButton } from "@ui-sdk/react/button"
import type { LucideIcon } from "lucide-react"
import type { ComponentProps } from "react"
import { withClass } from "../../lib/cx"

export type IconButtonVariant = "secondary" | "ghost" | "primary" | "inverse"
export type IconButtonSize = "sm" | "md" | "lg"
export type IconButtonShape = "square" | "circle"

export type IconButtonProps = Omit<ComponentProps<typeof SdkButton>, "aria-label"> & {
  "aria-label": string
  icon?: LucideIcon
  variant?: IconButtonVariant
  size?: IconButtonSize
  shape?: IconButtonShape
}

export function IconButton({
  icon: Icon,
  variant = "secondary",
  size = "md",
  shape = "square",
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <SdkButton
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      className={withClass("pp-icon-button", className)}
      {...props}
    >
      {Icon ? <Icon aria-hidden="true" strokeWidth={1.75} /> : children}
    </SdkButton>
  )
}
