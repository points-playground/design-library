"use client"

import { Button as SdkButton } from "@ui-sdk/react/button"
import { createContext, useContext, type HTMLAttributes, type MouseEvent, type ReactNode } from "react"
import { cx } from "../../lib/cx"

export type CardVariant = "default" | "elevated" | "tinted" | "muted" | "highlight" | "accent"
export type CardMediaAspect = "4/3" | "8/7" | "16/9" | "1/1" | "5/4" | "16/11"

const CardContext = createContext({ interactive: false })

function useInteractive() {
  return useContext(CardContext).interactive
}

export type CardProps = Omit<HTMLAttributes<HTMLElement>, "onClick" | "className" | "children"> & {
  variant?: CardVariant
  href?: string
  target?: string
  rel?: string
  interactive?: boolean
  disabled?: boolean
  onClick?: (event: MouseEvent<HTMLElement>) => unknown
  className?: string
  children?: ReactNode
}

export function Card({
  variant = "default",
  href,
  target,
  rel,
  interactive,
  disabled,
  onClick,
  className,
  children,
  ...props
}: CardProps) {
  const shared = {
    ...props,
    className: cx("pp-card", className),
    "data-variant": variant,
  }
  if (href !== undefined) {
    return (
      <CardContext.Provider value={{ interactive: true }}>
        <a {...shared} href={href} target={target} rel={rel} onClick={onClick} data-interactive="">
          {children}
        </a>
      </CardContext.Provider>
    )
  }
  if (interactive ?? onClick !== undefined) {
    return (
      <CardContext.Provider value={{ interactive: true }}>
        <SdkButton {...shared} onClick={onClick} disabled={disabled} data-interactive="">
          {children}
        </SdkButton>
      </CardContext.Provider>
    )
  }
  return (
    <CardContext.Provider value={{ interactive: false }}>
      <div {...shared}>{children}</div>
    </CardContext.Provider>
  )
}

type PartProps = HTMLAttributes<HTMLElement> & { children?: ReactNode }

function Part({ block, ...props }: PartProps & { block: "div" | "p" }) {
  const Tag = useInteractive() ? "span" : block
  return <Tag {...props} />
}

export function CardHeader({ className, ...props }: PartProps) {
  return <Part block="div" className={cx("pp-card-header", className)} {...props} />
}

export type CardTitleProps = PartProps & { headingLevel?: 2 | 3 | 4 | 5 | 6 }

export function CardTitle({ headingLevel = 3, className, ...props }: CardTitleProps) {
  const interactive = useInteractive()
  const Tag = interactive ? "span" : (`h${headingLevel}` as "h2" | "h3" | "h4" | "h5" | "h6")
  return <Tag className={cx("pp-card-title", className)} {...props} />
}

export function CardDescription({ className, ...props }: PartProps) {
  return <Part block="p" className={cx("pp-card-description", className)} {...props} />
}

export function CardBody({ className, ...props }: PartProps) {
  return <Part block="div" className={cx("pp-card-body", className)} {...props} />
}

export function CardFooter({ className, ...props }: PartProps) {
  return <Part block="div" className={cx("pp-card-footer", className)} {...props} />
}

export type CardMediaProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  src: string
  alt: string
  aspect?: CardMediaAspect
  loading?: "eager" | "lazy"
}

export function CardMedia({ src, alt, aspect = "4/3", loading = "lazy", className, style, ...props }: CardMediaProps) {
  const Tag = useInteractive() ? "span" : "div"
  return (
    <Tag className={cx("pp-card-media", className)} style={{ aspectRatio: aspect, ...style }} {...props}>
      <img src={src} alt={alt} loading={loading} decoding="async" />
    </Tag>
  )
}
