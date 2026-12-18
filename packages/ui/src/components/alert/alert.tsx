"use client"

import { CircleCheck, Info, OctagonAlert, TriangleAlert, X, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Button } from "../button/button"

export type AlertTone = "info" | "positive" | "warning" | "danger"

const TONE_ICONS: Record<AlertTone, LucideIcon> = {
  info: Info,
  positive: CircleCheck,
  warning: TriangleAlert,
  danger: OctagonAlert,
}

export interface AlertProps {
  tone?: AlertTone
  title?: ReactNode
  children?: ReactNode
  action?: ReactNode
  onDismiss?: () => void
  dismissLabel?: string
  icon?: LucideIcon | false
  live?: "polite" | "assertive"
  className?: string
}

export function Alert({
  tone = "info",
  title,
  children,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  icon,
  live,
  className,
}: AlertProps) {
  const Icon = icon === false ? null : (icon ?? TONE_ICONS[tone])
  return (
    <div className={cx("pp-alert", className)} data-tone={tone} aria-live={live}>
      {Icon && <Icon className="pp-alert-icon" aria-hidden="true" strokeWidth={1.75} />}
      <div className="pp-alert-main">
        {title && <p className="pp-alert-title">{title}</p>}
        {children && <div className="pp-alert-body">{children}</div>}
        {action && <div className="pp-alert-action">{action}</div>}
      </div>
      {onDismiss && (
        <Button variant="ghost" size="sm" className="pp-alert-dismiss" aria-label={dismissLabel} onClick={onDismiss}>
          <X aria-hidden="true" strokeWidth={1.75} />
        </Button>
      )}
    </div>
  )
}
