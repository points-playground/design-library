"use client"

import {
  createDrawerController,
  Drawer as SdkDrawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
  type DrawerController,
} from "@ui-sdk/react/drawer"
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIcon, MenuSeparator, MenuTrigger } from "@ui-sdk/react/menu"
import { renderElement, type RenderProp } from "@ui-sdk/react/primitive"
import { ChevronsUpDown, LogOut, Menu as MenuIcon, X, type LucideIcon } from "lucide-react"
import { createContext, useContext, useId, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Avatar } from "../../components/avatar/avatar"

export type AppShellTone = "light" | "dark"

interface ShellContextValue {
  nav: DrawerController
  inDrawer: boolean
}

const ShellContext = createContext<ShellContextValue | null>(null)

function useShell() {
  const value = useContext(ShellContext)
  if (!value) throw new Error("AppShell parts must render inside <AppShell>")
  return value
}

export type AppShellProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  sidebarTone?: AppShellTone
  strip?: boolean
  sidebar?: ReactNode
  children?: ReactNode
}

export function AppShell({ sidebarTone = "light", strip, sidebar, className, children, ...props }: AppShellProps) {
  const [nav] = useState(() => createDrawerController())
  return (
    <ShellContext.Provider value={{ nav, inDrawer: false }}>
      <div {...props} className={cx("pp-app-shell", className)} data-sidebar-tone={sidebarTone} data-strip={strip ? "" : undefined}>
        {strip && <div className="pp-app-shell-strip" aria-hidden="true" />}
        <div className="pp-app-shell-frame">
          {sidebar}
          <div className="pp-app-shell-column">{children}</div>
        </div>
      </div>
    </ShellContext.Provider>
  )
}

export interface AppShellSidebarProps {
  brand: ReactNode
  brandHref?: string
  navLabel?: string
  footer?: ReactNode
  children?: ReactNode
  closeLabel?: string
  className?: string
}

export function AppShellSidebar({
  brand,
  brandHref,
  navLabel = "Workspace",
  footer,
  children,
  closeLabel = "Close navigation",
  className,
}: AppShellSidebarProps) {
  const shell = useShell()
  const brandMark = (
    <span className="pp-app-shell-brand-inner">
      <span className="pp-app-shell-mark" aria-hidden="true" />
      <span className="pp-app-shell-name">{brand}</span>
    </span>
  )
  const body = (
    <>
      <nav aria-label={navLabel} className="pp-app-shell-nav">
        {children}
      </nav>
      {footer && <div className="pp-app-shell-sidebar-footer">{footer}</div>}
    </>
  )
  return (
    <>
      <aside className={cx("pp-app-shell-sidebar", className)} aria-label={`${navLabel} sidebar`}>
        <div className="pp-app-shell-brand">{brandHref ? <a href={brandHref}>{brandMark}</a> : brandMark}</div>
        {body}
      </aside>
      <SdkDrawer controller={shell.nav} side="left" preventEdgeSwipe>
        <DrawerBackdrop className="pp-drawer-backdrop" />
        <DrawerContent className="pp-drawer pp-app-shell-drawer">
          <ShellContext.Provider value={{ ...shell, inDrawer: true }}>
            <div className="pp-app-shell-drawer-header">
              <DrawerTitle className="pp-app-shell-brand">{brandMark}</DrawerTitle>
              <DrawerClose className="pp-drawer-dismiss" aria-label={closeLabel}>
                <X aria-hidden="true" strokeWidth={1.75} />
              </DrawerClose>
            </div>
            {body}
          </ShellContext.Provider>
        </DrawerContent>
      </SdkDrawer>
    </>
  )
}

export interface AppShellNavGroupProps {
  label?: ReactNode
  children?: ReactNode
}

export function AppShellNavGroup({ label, children }: AppShellNavGroupProps) {
  const id = useId()
  return (
    <div className="pp-app-shell-nav-group">
      {label && (
        <p id={id} className="pp-app-shell-nav-label">
          {label}
        </p>
      )}
      <ul className="pp-app-shell-nav-list" aria-labelledby={label ? id : undefined}>
        {children}
      </ul>
    </div>
  )
}

export interface AppShellNavItemProps {
  href?: string
  icon?: LucideIcon
  current?: boolean
  badge?: ReactNode
  onClick?: (event: MouseEvent<HTMLElement>) => void
  render?: RenderProp<object>
  children?: ReactNode
}

export function AppShellNavItem({ href, icon: Icon, current, badge, onClick, render, children }: AppShellNavItemProps) {
  const shell = useShell()
  const tag = href !== undefined || render ? "a" : "button"
  return (
    <li className="pp-app-shell-nav-entry">
      {renderElement(
        tag,
        {
          className: "pp-app-shell-nav-item",
          href,
          type: tag === "button" ? "button" : undefined,
          "aria-current": current ? "page" : undefined,
          "data-current": current ? "" : undefined,
          onClick: (event: MouseEvent<HTMLElement>) => {
            onClick?.(event)
            if (shell.inDrawer) shell.nav.close()
          },
          children: (
            <>
              {Icon && <Icon className="pp-app-shell-nav-icon" aria-hidden="true" strokeWidth={1.75} />}
              <span className="pp-app-shell-nav-text">{children}</span>
              {badge !== undefined && <span className="pp-app-shell-nav-badge">{badge}</span>}
            </>
          ),
        },
        render,
      )}
    </li>
  )
}

export interface AppShellHeaderProps {
  children?: ReactNode
  actions?: ReactNode
  menuLabel?: string
  className?: string
}

export function AppShellHeader({ children, actions, menuLabel = "Open navigation", className }: AppShellHeaderProps) {
  const shell = useShell()
  return (
    <header className={cx("pp-app-shell-header", className)}>
      <DrawerTrigger
        controller={shell.nav}
        className="pp-icon-button pp-app-shell-menu"
        data-variant="ghost"
        data-size="md"
        data-shape="square"
        aria-label={menuLabel}
      >
        <MenuIcon aria-hidden="true" strokeWidth={1.75} />
      </DrawerTrigger>
      <div className="pp-app-shell-header-title">{children}</div>
      {actions && <div className="pp-app-shell-header-actions">{actions}</div>}
    </header>
  )
}

export type AppShellMainProps = HTMLAttributes<HTMLElement> & { width?: "full" | "wide" | "narrow" }

export function AppShellMain({ width = "wide", className, ...props }: AppShellMainProps) {
  return <main {...props} className={cx("pp-app-shell-main", className)} data-width={width} />
}

export interface AppShellAccountItem {
  value: string
  label: string
  icon?: LucideIcon
}

export interface AppShellAccountMenuProps {
  name: string
  email?: string
  avatarSrc?: string
  items?: readonly AppShellAccountItem[]
  onAction?: (value: string) => unknown
  onSignOut?: () => unknown
  signOutLabel?: string
  compact?: boolean
}

export function AppShellAccountMenu({
  name,
  email,
  avatarSrc,
  items = [],
  onAction,
  onSignOut,
  signOutLabel = "Sign out",
  compact,
}: AppShellAccountMenuProps) {
  return (
    <Menu onAction={(value) => (value === "sign-out" ? onSignOut?.() : onAction?.(String(value)))}>
      <MenuTrigger className="pp-app-shell-account" data-compact={compact ? "" : undefined} aria-label={`Account: ${name}`}>
        <Avatar name={name} src={avatarSrc} size="sm" tone="ink" />
        {!compact && (
          <span className="pp-app-shell-account-text">
            <span className="pp-app-shell-account-name">{name}</span>
            {email && <span className="pp-app-shell-account-email">{email}</span>}
          </span>
        )}
        {!compact && <ChevronsUpDown className="pp-app-shell-account-chevron" aria-hidden="true" strokeWidth={1.75} />}
      </MenuTrigger>
      <MenuContent className="pp-dropdown-menu pp-app-shell-account-menu" side="top" align="start" sideOffset={6} collisionPadding={12}>
        <MenuGroup>
          <MenuGroupLabel className="pp-app-shell-account-label">{email ?? name}</MenuGroupLabel>
          {items.map((item) => (
            <MenuItem key={item.value} value={item.value} className="pp-dropdown-menu-item">
              {item.icon && (
                <MenuItemIcon className="pp-dropdown-menu-item-icon">
                  <item.icon aria-hidden="true" strokeWidth={1.75} />
                </MenuItemIcon>
              )}
              {item.label}
            </MenuItem>
          ))}
        </MenuGroup>
        {items.length > 0 && <MenuSeparator className="pp-dropdown-menu-separator" />}
        <MenuItem value="sign-out" className="pp-dropdown-menu-item">
          <MenuItemIcon className="pp-dropdown-menu-item-icon">
            <LogOut aria-hidden="true" strokeWidth={1.75} />
          </MenuItemIcon>
          {signOutLabel}
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
