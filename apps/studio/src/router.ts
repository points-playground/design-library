import { THEME_IDS, type ThemeId } from "@pp/tokens"
import { useSyncExternalStore } from "react"

export type ViewMode = "single" | "compare"

export type Route =
  | { page: "overview" }
  | { page: "foundations" }
  | { page: "components"; slug?: string }
  | { page: "matrix" }
  | { page: "compositions"; id?: string }

const THEME_KEY = "pp-design-library-theme"
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("popstate", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("popstate", listener)
  }
}

export function parseRoute(pathname: string): Route {
  const parts = pathname.split("/").filter(Boolean)
  switch (parts[0]) {
    case "foundations":
      return { page: "foundations" }
    case "components":
      return { page: "components", slug: parts[1] }
    case "matrix":
      return { page: "matrix" }
    case "compositions":
      return { page: "compositions", id: parts[1] }
    default:
      return { page: "overview" }
  }
}

export function routePath(route: Route) {
  switch (route.page) {
    case "overview":
      return "/"
    case "foundations":
      return "/foundations"
    case "components":
      return route.slug ? `/components/${route.slug}` : "/components"
    case "matrix":
      return "/matrix"
    case "compositions":
      return route.id ? `/compositions/${route.id}` : "/compositions"
  }
}

function isTheme(value: string | null): value is ThemeId {
  return !!value && (THEME_IDS as readonly string[]).includes(value)
}

export function readTheme(): ThemeId {
  const fromUrl = new URLSearchParams(window.location.search).get("theme")
  if (isTheme(fromUrl)) return fromUrl
  const stored = window.localStorage.getItem(THEME_KEY)
  return isTheme(stored) ? stored : "bistro-burgundy"
}

export function readView(): ViewMode {
  return new URLSearchParams(window.location.search).get("view") === "compare" ? "compare" : "single"
}

function writeUrl(pathname: string, params: URLSearchParams, replace = false) {
  const search = params.toString()
  const url = `${pathname}${search ? `?${search}` : ""}`
  if (replace) window.history.replaceState(null, "", url)
  else window.history.pushState(null, "", url)
  emit()
}

export function persistTheme(theme: ThemeId) {
  window.localStorage.setItem(THEME_KEY, theme)
}

export function setTheme(theme: ThemeId) {
  persistTheme(theme)
  const params = new URLSearchParams(window.location.search)
  params.set("theme", theme)
  writeUrl(window.location.pathname, params, true)
}

export function setView(view: ViewMode) {
  const params = new URLSearchParams(window.location.search)
  if (view === "compare") params.set("view", "compare")
  else params.delete("view")
  writeUrl(window.location.pathname, params, true)
}

export function navigate(route: Route) {
  const params = new URLSearchParams(window.location.search)
  writeUrl(routePath(route), params)
  window.scrollTo({ top: 0 })
}

export function href(route: Route) {
  const search = typeof window === "undefined" ? "" : window.location.search
  return `${routePath(route)}${search}`
}

function snapshot() {
  return `${window.location.pathname}${window.location.search}`
}

export function useLocationKey() {
  return useSyncExternalStore(subscribe, snapshot, () => "/")
}

export function useStudioState() {
  useLocationKey()
  return { route: parseRoute(window.location.pathname), theme: readTheme(), view: readView() }
}
