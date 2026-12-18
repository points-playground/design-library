"use client"

import { renderElement, type RenderProp } from "@ui-sdk/react/primitive"

export type ElementRender = RenderProp<object>

export function Element({ tag, render, ...props }: { tag: string; render?: ElementRender } & Record<string, unknown>) {
  return renderElement(tag, props, render)
}
