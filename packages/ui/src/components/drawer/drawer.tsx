"use client"

import {
  Drawer as SdkDrawer,
  DrawerBackdrop,
  DrawerClose as SdkDrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/react/drawer"
import { X } from "lucide-react"
import type { ComponentProps, CSSProperties, ReactElement, ReactNode } from "react"
import { withClass } from "../../lib/cx"
import type { ButtonSize, ButtonVariant } from "../button/button"

export type DrawerSide = "right" | "left" | "bottom"

export interface DrawerProps {
  title: ReactNode
  description?: ReactNode
  side?: DrawerSide
  trigger?: ReactElement
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof SdkDrawer>["onOpenChange"]
  children?: ReactNode
  footer?: ReactNode
  width?: number
  closeLabel?: string
  keepMounted?: boolean
}

export function Drawer({
  title,
  description,
  side = "right",
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  children,
  footer,
  width = 420,
  closeLabel = "Close panel",
  keepMounted,
}: DrawerProps) {
  return (
    <SdkDrawer
      side={side}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      preventEdgeSwipe={side !== "bottom"}
    >
      {trigger && <DrawerTrigger render={trigger} />}
      <DrawerBackdrop className="pp-drawer-backdrop" />
      <DrawerContent
        className="pp-drawer"
        keepMounted={keepMounted}
        style={{ "--pp-drawer-width": `${width}px` } as CSSProperties}
      >
        <div className="pp-drawer-header">
          <div className="pp-drawer-heading">
            <DrawerTitle className="pp-drawer-title">{title}</DrawerTitle>
            {description && <DrawerDescription className="pp-drawer-description">{description}</DrawerDescription>}
          </div>
          <SdkDrawerClose className="pp-drawer-dismiss" aria-label={closeLabel}>
            <X aria-hidden="true" strokeWidth={1.75} />
          </SdkDrawerClose>
        </div>
        {children && <div className="pp-drawer-body">{children}</div>}
        {footer && <div className="pp-drawer-footer">{footer}</div>}
      </DrawerContent>
    </SdkDrawer>
  )
}

export type DrawerCloseProps = ComponentProps<typeof SdkDrawerClose> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function DrawerClose({ variant = "secondary", size = "md", className, ...props }: DrawerCloseProps) {
  return (
    <SdkDrawerClose data-variant={variant} data-size={size} className={withClass("pp-button", className)} {...props} />
  )
}
