import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Combobox } from "./combobox"

export const meta: DemoMeta = {
  slug: "combobox",
  name: "Combobox",
  category: "Forms and inputs",
  description: "Searches a long list as you type and puts the chosen label in the input, with an empty state when nothing matches.",
  usedBy: ["iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/combobox"],
  keyboard: [
    { keys: "Type", action: "Filters the options" },
    { keys: "Down or Up", action: "Opens the list and moves the highlight" },
    { keys: "Enter", action: "Chooses the highlighted option" },
    { keys: "Escape", action: "Closes the list" },
  ],
  controls: {
    label: { type: "text", label: "Label", default: "Machine model" },
    placeholder: { type: "text", label: "Placeholder", default: "Search 38 machines" },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    `<Combobox\n  label="${str(v, "label")}"\n  placeholder="${str(v, "placeholder")}"\n  items={machines}\n  emptyText="No machine by that name"\n/>`,
}

const MACHINES = [
  { value: "cat-259d", label: "2019 Cat 259D" },
  { value: "ford-f550", label: "2018 Ford F-550" },
  { value: "bobcat-e35", label: "2020 Bobcat E35" },
  { value: "cat-262d", label: "2017 Cat 262D" },
  { value: "kubota-svl75", label: "2016 Kubota SVL75-2" },
  { value: "takeuchi-tl8", label: "2021 Takeuchi TL8" },
]

export function Demo({ values }: DemoProps) {
  const [model, setModel] = useState<string | null>(null)
  return (
    <div className="pp-demo-stack" style={{ width: 300 }}>
      <Combobox
        label={str(values, "label", "Machine model")}
        placeholder={str(values, "placeholder")}
        disabled={bool(values, "disabled")}
        items={MACHINES}
        value={model}
        onValueChange={setModel}
        emptyText="No machine by that name"
      />
      <p style={{ margin: 0, fontSize: 13, color: "var(--pp-ink-3)" }}>
        {model ? `Watching ${MACHINES.find((m) => m.value === model)?.label}` : "Nothing watched yet"}
      </p>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 240 }}>
      <Combobox label="Marina" items={["Pilot House, Key Largo", "Ocean Reef", "Islamorada"]} placeholder="Search marinas" />
    </div>
  )
}
