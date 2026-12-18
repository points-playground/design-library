"use client"

import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  createToaster,
  toast,
} from "@ui-sdk/react/toast"
import { X } from "lucide-react"
import type { ComponentProps } from "react"

export { createToaster, toast }

type RegionProps = ComponentProps<typeof ToastRegion>

export interface ToasterProps {
  toaster?: RegionProps["toaster"]
  side?: RegionProps["side"]
  align?: RegionProps["align"]
  maxVisible?: number
}

export function Toaster({ toaster, side = "bottom", align = "end", maxVisible = 3 }: ToasterProps) {
  return (
    <ToastRegion className="pp-toaster" toaster={toaster} side={side} align={align} maxVisible={maxVisible}>
      {(item) => (
        <Toast className="pp-toast">
          <span className="pp-toast-mark" aria-hidden="true" />
          <div className="pp-toast-text">
            <ToastTitle className="pp-toast-title" />
            {item.description ? <ToastDescription className="pp-toast-description" /> : null}
          </div>
          {item.action ? <ToastAction className="pp-toast-action" /> : null}
          <ToastClose className="pp-toast-close" aria-label="Dismiss notification">
            <X aria-hidden="true" strokeWidth={1.75} />
          </ToastClose>
        </Toast>
      )}
    </ToastRegion>
  )
}
