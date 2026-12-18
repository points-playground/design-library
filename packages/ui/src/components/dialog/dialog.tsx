"use client"

import {
  Dialog as SdkDialog,
  DialogBackdrop,
  DialogClose as SdkDialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { X } from "lucide-react"
import type { ComponentProps, ReactElement, ReactNode } from "react"
import { withClass } from "../../lib/cx"
import type { ButtonSize, ButtonVariant } from "../button/button"

export type DialogSize = "sm" | "md" | "lg"

export interface DialogProps {
  title: ReactNode
  description?: ReactNode
  trigger?: ReactElement
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof SdkDialog>["onOpenChange"]
  children?: ReactNode
  footer?: ReactNode
  size?: DialogSize
  closeLabel?: string
  keepMounted?: boolean
}

export function Dialog({
  title,
  description,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  children,
  footer,
  size = "md",
  closeLabel = "Close dialog",
  keepMounted,
}: DialogProps) {
  return (
    <SdkDialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogBackdrop className="pp-dialog-backdrop" />
      <DialogContent className="pp-dialog" data-size={size} keepMounted={keepMounted}>
        <div className="pp-dialog-header">
          <DialogTitle className="pp-dialog-title">{title}</DialogTitle>
          <SdkDialogClose className="pp-dialog-dismiss" aria-label={closeLabel}>
            <X aria-hidden="true" strokeWidth={1.75} />
          </SdkDialogClose>
        </div>
        {description && <DialogDescription className="pp-dialog-description">{description}</DialogDescription>}
        {children && <div className="pp-dialog-body">{children}</div>}
        {footer && <div className="pp-dialog-footer">{footer}</div>}
      </DialogContent>
    </SdkDialog>
  )
}

export type DialogCloseProps = ComponentProps<typeof SdkDialogClose> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function DialogClose({ variant = "secondary", size = "md", className, ...props }: DialogCloseProps) {
  return (
    <SdkDialogClose
      data-variant={variant}
      data-size={size}
      className={withClass("pp-button", className)}
      {...props}
    />
  )
}
