import { bool, type DemoMeta, type DemoProps } from "../../demo"
import { Accordion, type AccordionEntry } from "./accordion"

export const meta: DemoMeta = {
  slug: "accordion",
  name: "Accordion",
  category: "Overlays and feedback",
  description: "Shows and hides sections from their headings, like pricing questions under a plan. Each trigger sits in a real heading so screen reader heading navigation reaches it.",
  usedBy: ["opening-radar", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/accordion"],
  behaviors: ["disclosure", "panel height animation"],
  keyboard: [
    { keys: "Tab", action: "Moves between section triggers" },
    { keys: "Enter or Space", action: "Opens or closes the focused section" },
  ],
  controls: {
    multiple: { type: "boolean", label: "Several open at once", default: false },
    firstOpen: { type: "boolean", label: "First section open", default: true },
  },
  code: (v) =>
    `<Accordion\n  aria-label="Pricing questions"${bool(v, "multiple") ? "\n  multiple" : ""}${bool(v, "firstOpen", true) ? `\n  defaultValue={["metros"]}` : ""}\n  items={[\n    { value: "metros", title: "How many metros can I watch?", content: "..." },\n  ]}\n/>`,
}

const items: AccordionEntry[] = [
  {
    value: "metros",
    title: "How many metros can I watch?",
    content: <p>Austin and Houston are live today. Each metro is $149 a month, and you can add or drop one any time.</p>,
  },
  {
    value: "timing",
    title: "When does the 7 AM text arrive?",
    content: (
      <p>
        We read yesterday's TABC filings overnight, trace each LLC to a person and send the text by 7 AM Central.
      </p>
    ),
  },
  {
    value: "verified",
    title: "What does verified by 3 sources mean?",
    content: (
      <p>The cell number matched the Secretary of State filing, a permit application and a public listing.</p>
    ),
  },
]

export function Demo({ values }: DemoProps) {
  const multiple = bool(values, "multiple")
  const firstOpen = bool(values, "firstOpen", true)
  return (
    <div className="pp-accordion-demo">
      <Accordion
        key={`${multiple}-${firstOpen}`}
        aria-label="Pricing questions"
        multiple={multiple}
        defaultValue={firstOpen ? ["metros"] : []}
        items={items}
      />
    </div>
  )
}

export function MatrixPreview() {
  return <Accordion aria-label="Pricing questions" items={items.slice(0, 2)} />
}
