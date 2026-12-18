"use client"

import { createAgent, type AgentComponent, type AgentStep } from "@ui-sdk/react/agent"

export type LibraryAgent = ReturnType<typeof createAgent>
export type { AgentComponent, AgentStep }

type Allow = NonNullable<Parameters<typeof createAgent>[0]>["allow"]

let shared: LibraryAgent | undefined

export function getLibraryAgent(allow?: Allow): LibraryAgent {
  shared ??= createAgent({ allow: allow ?? ((step) => !step.confirm) })
  return shared
}

export function scopedSnapshot(agent: LibraryAgent, scope: Element): AgentComponent[] {
  const all = agent.snapshot()
  const hadHidden = scope.hasAttribute("data-agent-hidden")
  scope.setAttribute("data-agent-hidden", "")
  let outside: AgentComponent[]
  try {
    outside = agent.snapshot()
  } finally {
    if (!hadHidden) scope.removeAttribute("data-agent-hidden")
  }
  const outsideRefs = new Set(outside.map((entry) => entry.ref))
  return all.filter(
    (entry) =>
      !entry.offPage && !outsideRefs.has(entry.ref) && entry.component !== "more" && entry.component !== "closed",
  )
}
