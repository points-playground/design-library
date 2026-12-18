import { VENTURES } from "@pp/tokens"
import {
  Badge,
  Button,
  Select,
  Tabs,
  TextField,
  getLibraryAgent,
  scopedSnapshot,
  toast,
  type AgentComponent,
  type DemoMeta,
  type DemoValues,
} from "@pp/ui"
import { Copy, RefreshCw, Play } from "lucide-react"
import { useCallback, useEffect, useState, type RefObject } from "react"

function productName(venture: string) {
  return VENTURES.find((item) => item.id === venture)?.name ?? venture
}

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h4 className="text-[13px] font-medium text-(--pp-ink)">{label}</h4>
        <Button
          variant="secondary"
          size="sm"
          onClick={async () => {
            await navigator.clipboard?.writeText(code)
            toast.success("Copied to the clipboard")
          }}
        >
          <Copy aria-hidden="true" />
          <span>Copy</span>
        </Button>
      </div>
      <pre className="studio-code rounded-(--pp-radius) border border-(--pp-hairline) bg-(--pp-muted) p-4 text-(--pp-ink)">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function AgentPanel({ meta, canvasRef }: { meta: DemoMeta; canvasRef: RefObject<HTMLElement | null> }) {
  const [entries, setEntries] = useState<AgentComponent[]>([])
  const [target, setTarget] = useState<string | null>(null)
  const [action, setAction] = useState<string | null>(null)
  const [args, setArgs] = useState("[]")
  const [result, setResult] = useState<string>("")

  const refresh = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const next = scopedSnapshot(getLibraryAgent(), canvas)
    setEntries(next)
    setTarget((current) => (current && next.some((entry) => entry.ref === current) ? current : (next[0]?.ref ?? null)))
  }, [canvasRef])

  useEffect(() => {
    const frame = requestAnimationFrame(refresh)
    return () => cancelAnimationFrame(frame)
  }, [refresh, meta.slug])

  const selected = entries.find((entry) => entry.ref === target)
  const actions = selected?.actions ?? []
  const activeAction = action && actions.includes(action) ? action : (actions[0] ?? null)

  async function run() {
    if (!selected || !activeAction) return
    let parsed: unknown[]
    try {
      const value = JSON.parse(args || "[]")
      parsed = Array.isArray(value) ? value : [value]
    } catch {
      setResult("Arguments must be JSON, like [\"Houston\"] or [true].")
      return
    }
    const outcome = await getLibraryAgent().act({ steps: [{ ref: selected.ref, action: activeAction, args: parsed }] })
    setResult(JSON.stringify(outcome.ok ? { ok: true, steps: outcome.steps } : { ok: false, error: outcome.error }, null, 2))
    requestAnimationFrame(refresh)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 text-[13px] text-(--pp-ink-2)">
          Live <code className="pp-mono">createAgent().snapshot()</code> of the canvas, {entries.length}{" "}
          {entries.length === 1 ? "component" : "components"}.
        </p>
        <Button variant="secondary" size="sm" className="shrink-0" onClick={refresh}>
          <RefreshCw aria-hidden="true" />
          <span>Refresh snapshot</span>
        </Button>
      </div>
      <pre
        aria-label="Agent snapshot"
        className="studio-code max-h-80 rounded-(--pp-radius) border border-(--pp-hairline) bg-(--pp-muted) p-4 text-(--pp-ink)"
      >
        <code>{JSON.stringify(entries, null, 2)}</code>
      </pre>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Select
          label="Agent target"
          items={entries.map((entry) => ({ value: entry.ref, label: `${entry.ref} ${entry.label ?? entry.component}` }))}
          value={target}
          onValueChange={setTarget}
          placeholder="No components"
        />
        <Select
          label="Agent action"
          items={actions}
          value={activeAction}
          onValueChange={setAction}
          placeholder="No actions"
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <TextField label="Arguments as JSON" value={args} onValueChange={setArgs} />
        </div>
        <Button onClick={run} disabled={!activeAction} focusableWhenDisabled>
          <Play aria-hidden="true" />
          <span>Run act()</span>
        </Button>
      </div>
      {result && (
        <pre aria-label="Agent result" className="studio-code max-h-60 rounded-(--pp-radius) border border-(--pp-hairline) p-4">
          <code>{result}</code>
        </pre>
      )}
    </div>
  )
}

export function Inspector({
  meta,
  values,
  canvasRef,
}: {
  meta: DemoMeta
  values: DemoValues
  canvasRef: RefObject<HTMLElement | null>
}) {
  return (
    <Tabs
      aria-label="Inspector"
      variant="underline"
      defaultValue="agent"
      items={[
        {
          value: "agent",
          label: "UI SDK and agent",
          content: (
            <div className="flex flex-col gap-6 pt-5">
              <section aria-labelledby="sdk-entries" className="flex flex-col gap-2">
                <h4 id="sdk-entries" className="text-[13px] font-medium text-(--pp-ink)">
                  UI SDK entries and behaviors
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {meta.uiSdk.map((entry) => (
                    <Badge key={entry} tone="tag" mono>
                      {entry}
                    </Badge>
                  ))}
                  {(meta.behaviors ?? []).map((behavior) => (
                    <Badge key={behavior} tone="neutral" mono>
                      {behavior}
                    </Badge>
                  ))}
                </div>
              </section>
              {meta.keyboard.length > 0 && (
                <section aria-labelledby="sdk-keys" className="flex flex-col gap-2">
                  <h4 id="sdk-keys" className="text-[13px] font-medium text-(--pp-ink)">
                    Keyboard
                  </h4>
                  <table className="w-full border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-(--pp-hairline) text-(--pp-ink-3)">
                        <th scope="col" className="w-48 py-1.5 font-medium">
                          Keys
                        </th>
                        <th scope="col" className="py-1.5 font-medium">
                          What it does
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {meta.keyboard.map((binding) => (
                        <tr key={binding.keys} className="border-b border-(--pp-hairline-soft)">
                          <td className="pp-mono py-2 pr-3 text-[12px] text-(--pp-ink)">{binding.keys}</td>
                          <td className="py-2 text-(--pp-ink-2)">{binding.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              )}
              <AgentPanel meta={meta} canvasRef={canvasRef} />
            </div>
          ),
        },
        {
          value: "code",
          label: "React code",
          content: (
            <div className="flex flex-col gap-5 pt-5">
              <CodeBlock label="Usage with the current controls" code={meta.code(values)} />
              <CodeBlock
                label="Import"
                code={`import "@pp/ui/styles.css"\nimport { ${meta.name.replace(/\s+/g, "")} } from "@pp/ui"`}
              />
            </div>
          ),
        },
        {
          value: "used-by",
          label: "Used by",
          content: (
            <div className="flex flex-col gap-3 pt-5">
              <p className="text-[13.5px] text-(--pp-ink-2)">
                {meta.name} ships in {meta.usedBy.length} of the 4 product repos.
              </p>
              <div className="flex flex-wrap gap-2">
                {meta.usedBy.map((venture) => (
                  <Badge key={venture} tone="highlight" shape="pill">
                    {venture} <span className="text-(--pp-ink-3)">{productName(venture)}</span>
                  </Badge>
                ))}
              </div>
            </div>
          ),
        },
      ]}
    />
  )
}
