import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Breadcrumb, type BreadcrumbItem } from "../../components/breadcrumb/breadcrumb"

export type PageHeaderProps = Omit<HTMLAttributes<HTMLElement>, "title" | "children"> & {
  title: ReactNode
  description?: ReactNode
  breadcrumb?: readonly BreadcrumbItem[]
  status?: ReactNode
  actions?: ReactNode
  headingLevel?: 1 | 2
  divider?: boolean
}

export function PageHeader({
  title,
  description,
  breadcrumb,
  status,
  actions,
  headingLevel = 1,
  divider,
  className,
  ...props
}: PageHeaderProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2"
  return (
    <header {...props} className={cx("pp-page-header", className)} data-divider={divider ? "" : undefined}>
      {breadcrumb && breadcrumb.length > 0 && <Breadcrumb className="pp-page-header-breadcrumb" items={breadcrumb} />}
      <div className="pp-page-header-row">
        <div className="pp-page-header-heading">
          <div className="pp-page-header-title-row">
            <Heading className="pp-page-header-title">{title}</Heading>
            {status && <span className="pp-page-header-status">{status}</span>}
          </div>
          {description && <p className="pp-page-header-description">{description}</p>}
        </div>
        {actions && <div className="pp-page-header-actions">{actions}</div>}
      </div>
    </header>
  )
}
