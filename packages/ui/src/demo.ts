import type { Venture } from "@pp/tokens"
import type { ComponentType } from "react"

export type DemoCategory =
  | "Primitives"
  | "Forms and inputs"
  | "Navigation and search"
  | "Overlays and feedback"
  | "Data and product patterns"

export const DEMO_CATEGORIES: readonly DemoCategory[] = [
  "Primitives",
  "Forms and inputs",
  "Navigation and search",
  "Overlays and feedback",
  "Data and product patterns",
]

export type ControlSpec =
  | { type: "select"; label: string; options: readonly string[]; default: string }
  | { type: "boolean"; label: string; default: boolean }
  | { type: "text"; label: string; default: string }
  | { type: "number"; label: string; default: number; min: number; max: number; step?: number }

export type DemoControls = Record<string, ControlSpec>
export type DemoValues = Record<string, string | number | boolean>

export interface KeyboardBinding {
  keys: string
  action: string
}

export interface DemoMeta {
  slug: string
  name: string
  category: DemoCategory
  description: string
  usedBy: readonly Venture[]
  uiSdk: readonly string[]
  behaviors?: readonly string[]
  keyboard: readonly KeyboardBinding[]
  controls?: DemoControls
  code: (values: DemoValues) => string
}

export interface DemoProps {
  values: DemoValues
}

export interface DemoModule {
  meta: DemoMeta
  Demo: ComponentType<DemoProps>
  MatrixPreview: ComponentType
}

export function defaultValues(controls: DemoControls = {}): DemoValues {
  return Object.fromEntries(Object.entries(controls).map(([key, spec]) => [key, spec.default]))
}

export function str(values: DemoValues, key: string, fallback = "") {
  const value = values[key]
  return typeof value === "string" ? value : fallback
}

export function bool(values: DemoValues, key: string, fallback = false) {
  const value = values[key]
  return typeof value === "boolean" ? value : fallback
}

export function num(values: DemoValues, key: string, fallback = 0) {
  const value = values[key]
  return typeof value === "number" ? value : fallback
}
