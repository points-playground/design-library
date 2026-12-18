import type { LucideIcon } from "lucide-react"
import { useId, type ComponentProps, type ReactNode } from "react"
import { cx } from "../../lib/cx"

export type EmptyStateProps = Omit<ComponentProps<"section">, "title"> & {
  icon?: LucideIcon
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  tone?: "plain" | "muted"
}

export function EmptyState({ icon: Icon, title, description, action, tone = "plain", className, ...props }: EmptyStateProps) {
  const id = useId()
  return (
    <section aria-labelledby={`${id}-title`} className={cx("pp-empty-state", className)} data-tone={tone} {...props}>
      {Icon ? (
        <span className="pp-empty-state-icon" aria-hidden="true">
          <Icon strokeWidth={1.75} />
        </span>
      ) : null}
      <h3 id={`${id}-title`} className="pp-empty-state-title">
        {title}
      </h3>
      {description ? <p className="pp-empty-state-description">{description}</p> : null}
      {action ? <div className="pp-empty-state-action">{action}</div> : null}
    </section>
  )
}
