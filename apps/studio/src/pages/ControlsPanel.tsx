import { NumberInput, SegmentedControl, Select, Switch, TextField, type DemoControls, type DemoValues } from "@pp/ui"

export function ControlsPanel({
  controls,
  values,
  onChange,
}: {
  controls: DemoControls
  values: DemoValues
  onChange: (key: string, value: string | number | boolean) => void
}) {
  const entries = Object.entries(controls)
  if (entries.length === 0) {
    return <p className="text-[13.5px] text-(--pp-ink-3)">This component has no props to play with. Use the canvas directly.</p>
  }
  return (
    <form className="flex flex-col gap-4" aria-label="Controls" onSubmit={(event) => event.preventDefault()}>
      {entries.map(([key, spec]) => {
        const value = values[key]
        switch (spec.type) {
          case "boolean":
            return (
              <Switch
                key={key}
                label={spec.label}
                checked={value === true}
                onCheckedChange={(checked) => onChange(key, checked)}
              />
            )
          case "text":
            return (
              <TextField
                key={key}
                label={spec.label}
                value={typeof value === "string" ? value : ""}
                onValueChange={(next) => onChange(key, next)}
              />
            )
          case "number":
            return (
              <NumberInput
                key={key}
                label={spec.label}
                min={spec.min}
                max={spec.max}
                step={spec.step ?? 1}
                value={typeof value === "number" ? value : spec.default}
                onValueChange={(next) => onChange(key, next ?? spec.default)}
              />
            )
          case "select":
            return spec.options.length <= 3 && spec.options.every((option) => option.length <= 12) ? (
              <div key={key} className="flex flex-col gap-1.5">
                <span aria-hidden="true" className="text-[13px] font-medium text-(--pp-ink)">
                  {spec.label}
                </span>
                <SegmentedControl
                  aria-label={spec.label}
                  size="sm"
                  items={spec.options}
                  value={String(value)}
                  onValueChange={(next) => onChange(key, next)}
                />
              </div>
            ) : (
              <Select
                key={key}
                label={spec.label}
                items={spec.options}
                value={String(value)}
                onValueChange={(next) => next !== null && onChange(key, next)}
              />
            )
        }
      })}
    </form>
  )
}
