import { Button, type ButtonProps } from "@pp/ui"
import type { ReactNode } from "react"
import { href, navigate, type Route } from "../router"

type NavLinkProps = Omit<ButtonProps, "render" | "onClick" | "children"> & {
  to: Route
  current?: boolean
  onNavigate?: () => void
  children: ReactNode
}

export function NavLink({ to, current, onNavigate, children, variant = "ghost", size = "sm", ...props }: NavLinkProps) {
  return (
    <Button
      {...props}
      variant={variant}
      size={size}
      aria-current={current ? "page" : undefined}
      render={<a href={href(to)} />}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return
        event.preventDefault()
        navigate(to)
        onNavigate?.()
      }}
    >
      {children}
    </Button>
  )
}
