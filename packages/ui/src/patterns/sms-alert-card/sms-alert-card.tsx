import { useId, type ComponentProps, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Element, type ElementRender } from "../../lib/element"

export interface SmsAlertRow {
  id: string
  title: ReactNode
  subtitle?: ReactNode
  value?: ReactNode
  badge?: ReactNode
  highlighted?: boolean
}

export interface SmsAlertMetric {
  label: string
  value: ReactNode
}

export type SmsAlertCardProps = Omit<ComponentProps<"article">, "title"> & {
  sender: ReactNode
  time?: ReactNode
  message?: ReactNode
  rows?: readonly SmsAlertRow[]
  metrics?: readonly SmsAlertMetric[]
  spread?: ReactNode
  edge?: boolean
  onDark?: boolean
  render?: ElementRender
}

export function SmsAlertCard({
  sender,
  time,
  message,
  rows,
  metrics,
  spread,
  edge,
  onDark,
  className,
  children,
  render,
  ...props
}: SmsAlertCardProps) {
  const id = useId()
  const hasFooter = (metrics && metrics.length > 0) || spread
  return (
    <Element
      tag="article"
      render={render}
      aria-labelledby={`${id}-sender`}
      className={cx("pp-sms-alert-card", className)}
      data-edge={edge ? "" : undefined}
      data-on-dark={onDark ? "" : undefined}
      {...props}
    >
      <header className="pp-sms-alert-card-header">
        <h3 id={`${id}-sender`} className="pp-sms-alert-card-sender">
          {sender}
        </h3>
        {time ? <span className="pp-sms-alert-card-time">{time}</span> : null}
      </header>
      {message ? <p className="pp-sms-alert-card-message">{message}</p> : null}
      {rows && rows.length > 0 ? (
        <ul className="pp-sms-alert-card-rows">
          {rows.map((row) => (
            <li key={row.id} className="pp-sms-alert-card-row" data-highlighted={row.highlighted ? "" : undefined}>
              <span className="pp-sms-alert-card-row-text">
                <span className="pp-sms-alert-card-row-title">{row.title}</span>
                {row.subtitle ? <span className="pp-sms-alert-card-row-subtitle">{row.subtitle}</span> : null}
              </span>
              {row.value ? <span className="pp-sms-alert-card-row-value">{row.value}</span> : null}
              {row.badge ? <span className="pp-sms-alert-card-row-badge">{row.badge}</span> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {children}
      {hasFooter ? (
        <footer className="pp-sms-alert-card-footer">
          {metrics && metrics.length > 0 ? (
            <dl className="pp-sms-alert-card-metrics">
              {metrics.map((metric) => (
                <div key={metric.label} className="pp-sms-alert-card-metric">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {spread ? <span className="pp-sms-alert-card-spread">{spread}</span> : null}
        </footer>
      ) : null}
    </Element>
  )
}
