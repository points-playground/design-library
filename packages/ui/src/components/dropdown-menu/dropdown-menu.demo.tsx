import { Archive, Copy, MessageSquareText, Phone } from "lucide-react"
import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { DropdownMenu, type DropdownMenuItem } from "./dropdown-menu"

export const meta: DemoMeta = {
  slug: "dropdown-menu",
  name: "Dropdown menu",
  category: "Overlays and feedback",
  description: "Row actions from a button. Each row gets its own menu with a trigger named for that row, so a person and an agent both know which filing they are acting on.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/menu"],
  behaviors: ["createPopup", "createRovingFocus", "createTypeahead"],
  keyboard: [
    { keys: "Enter, Space or Down", action: "Opens the menu on its first item" },
    { keys: "Up and Down", action: "Move between items, wrapping at the ends" },
    { keys: "Enter", action: "Runs the highlighted item and closes the menu" },
    { keys: "Escape", action: "Closes the menu and returns focus to the trigger" },
  ],
  controls: {
    row: { type: "text", label: "Row", default: "Casa Brava" },
    iconOnly: { type: "boolean", label: "Icon-only trigger", default: true },
    icons: { type: "boolean", label: "Item icons", default: true },
  },
  code: (v) =>
    `<DropdownMenu\n  ${bool(v, "iconOnly", true) ? `triggerAriaLabel="Actions for ${str(v, "row")}"` : `triggerLabel="Actions"`}\n  items={[\n    { value: "call", label: "Call the owner" },\n    { value: "text", label: "Text the owner" },\n    { type: "separator", id: "s1" },\n    { value: "archive", label: "Archive filing", destructive: true },\n  ]}\n  onAction={(value) => run(value)}\n/>`,
}

function rowItems(icons: boolean): DropdownMenuItem[] {
  return [
    { value: "call", label: "Call the owner", icon: icons ? Phone : undefined },
    { value: "text", label: "Text the owner", icon: icons ? MessageSquareText : undefined },
    { value: "copy", label: "Copy TABC number", icon: icons ? Copy : undefined, shortcut: "mod+c" },
    { type: "separator", id: "danger" },
    { value: "archive", label: "Archive filing", icon: icons ? Archive : undefined, destructive: true },
  ]
}

export function Demo({ values }: DemoProps) {
  const [last, setLast] = useState("No action yet")
  const row = str(values, "row", "Casa Brava")
  const items = rowItems(bool(values, "icons", true))
  return (
    <div className="pp-demo-stack">
      <div className="pp-demo-row">
        {bool(values, "iconOnly", true) ? (
          <DropdownMenu items={items} triggerAriaLabel={`Actions for ${row}`} onAction={(value) => setLast(`${value}: ${row}`)} />
        ) : (
          <DropdownMenu items={items} triggerLabel="Actions" onAction={(value) => setLast(`${value}: ${row}`)} />
        )}
        <span>{row}</span>
      </div>
      <output className="pp-dropdown-menu-status">
        {last}
      </output>
    </div>
  )
}

export function MatrixPreview() {
  return <DropdownMenu items={rowItems(true)} triggerLabel="Actions" />
}
