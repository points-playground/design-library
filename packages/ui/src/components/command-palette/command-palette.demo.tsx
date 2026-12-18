import { useState } from "react"
import { str, type DemoMeta, type DemoProps } from "../../demo"
import { CommandPalette, type PaletteCommand } from "./command-palette"

const COMMANDS: PaletteCommand[] = [
  { value: "casa-brava", label: "Casa Brava, Maria Delgado", group: "Austin filings", keywords: ["east 6th", "oak street"] },
  { value: "little-ember", label: "Little Ember Pizza, Jordan Pike", group: "Austin filings", keywords: ["south lamar"] },
  { value: "hanami", label: "Hanami Handroll, Kenji Okafor", group: "Austin filings", keywords: ["mueller"] },
  { value: "cat-259d", label: "2019 Cat 259D, GovDeals", group: "Deal desk", keywords: ["track loader", "columbus"] },
  { value: "slip-42", label: "Slip 42, center pier east", group: "Marinas", keywords: ["pilot house", "key largo"] },
  { value: "export", label: "Export CSV", group: "Actions", shortcut: "mod+e" },
]

export const meta: DemoMeta = {
  slug: "command-palette",
  name: "Command palette",
  category: "Navigation and search",
  description: "A dialog with a searchable command list, opened from anywhere with Command or Control and K. The Studio uses it to jump between components.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/dialog", "@ui-sdk/react/command"],
  behaviors: ["createListbox", "Shortcuts", "createFocusRecovery"],
  keyboard: [
    { keys: "Command or Control and K", action: "Opens the palette from anywhere on the page" },
    { keys: "Up and Down arrows", action: "Highlights the previous or next command" },
    { keys: "Enter", action: "Runs the highlighted command and closes the palette" },
    { keys: "Escape", action: "Closes the palette and returns focus to its trigger" },
  ],
  controls: {
    triggerLabel: { type: "text", label: "Trigger label", default: "Search openings, deals and slips" },
    placeholder: { type: "text", label: "Placeholder", default: "Search by name, place or source" },
  },
  code: (v) =>
    `<CommandPalette\n  triggerLabel="${str(v, "triggerLabel")}"\n  placeholder="${str(v, "placeholder")}"\n  commands={[{ value: "casa-brava", label: "Casa Brava, Maria Delgado", group: "Austin filings" }]}\n  onAction={(value) => open(value)}\n/>`,
}

export function Demo({ values }: DemoProps) {
  const [ran, setRan] = useState<string | null>(null)
  return (
    <div className="pp-demo-stack" style={{ alignItems: "flex-start" }}>
      <CommandPalette
        commands={COMMANDS}
        triggerLabel={str(values, "triggerLabel", "Search openings, deals and slips")}
        placeholder={str(values, "placeholder", "Search by name, place or source")}
        title="Search openings, deals and slips"
        onAction={(value) => setRan(COMMANDS.find((command) => command.value === value)?.label ?? value)}
      />
      <p style={{ margin: 0, color: "var(--pp-ink-2)", fontSize: 14 }}>
        {ran ? `Opened ${ran}` : "Press the trigger, or Command or Control and K"}
      </p>
    </div>
  )
}

export function MatrixPreview() {
  return <CommandPalette commands={COMMANDS.slice(0, 3)} triggerLabel="Search filings" title="Search filings preview" />
}
