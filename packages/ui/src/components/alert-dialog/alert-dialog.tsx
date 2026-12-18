"use client"

import {
  AlertDialog as SdkAlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog"
import type { ComponentProps, ReactElement, ReactNode } from "react"

export type AlertDialogTone = "danger" | "default"

export interface AlertDialogProps {
  title: ReactNode
  description?: ReactNode
  trigger?: ReactElement
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof SdkAlertDialog>["onOpenChange"]
  confirmLabel?: ReactNode
  cancelLabel?: ReactNode
  onConfirm?: () => void | Promise<void>
  tone?: AlertDialogTone
  pendingAnnouncement?: string
  children?: ReactNode
}

export function AlertDialog({
  title,
  description,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  tone = "danger",
  pendingAnnouncement,
  children,
}: AlertDialogProps) {
  return (
    <SdkAlertDialog
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      pendingAnnouncement={pendingAnnouncement}
    >
      {trigger && <AlertDialogTrigger render={trigger} />}
      <AlertDialogBackdrop className="pp-alert-dialog-backdrop" />
      <AlertDialogContent className="pp-alert-dialog" data-tone={tone}>
        <AlertDialogTitle className="pp-alert-dialog-title">{title}</AlertDialogTitle>
        {description && (
          <AlertDialogDescription className="pp-alert-dialog-description">{description}</AlertDialogDescription>
        )}
        {children && <div className="pp-alert-dialog-body">{children}</div>}
        <div className="pp-alert-dialog-footer">
          <AlertDialogClose className="pp-button" data-variant="secondary" data-size="md">
            {cancelLabel}
          </AlertDialogClose>
          <AlertDialogClose
            className="pp-button pp-alert-dialog-confirm"
            data-variant={tone === "danger" ? "danger" : "primary"}
            data-size="md"
            value="confirm"
            action={onConfirm ? () => onConfirm() : undefined}
          >
            {confirmLabel}
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </SdkAlertDialog>
  )
}
