import { num, type DemoMeta, type DemoProps } from "../../demo"
import { Pagination } from "./pagination"

export const meta: DemoMeta = {
  slug: "pagination",
  name: "Pagination",
  category: "Navigation and search",
  description: "Pages through long result sets, like all 1,042 lots of a sale or 38 ranked machines, with steps that stay focusable at the ends.",
  usedBy: ["estate-comp", "iron-sniper", "opening-radar"],
  uiSdk: ["@ui-sdk/react/pagination"],
  keyboard: [
    { keys: "Tab", action: "Moves between Previous, each page and Next" },
    { keys: "Enter or Space", action: "Goes to the focused page" },
  ],
  controls: {
    pageCount: { type: "number", label: "Pages", default: 12, min: 1, max: 60, step: 1 },
    siblings: { type: "number", label: "Siblings", default: 1, min: 0, max: 3, step: 1 },
  },
  code: (v) =>
    `<Pagination aria-label="Lot pages" pageCount={${num(v, "pageCount", 12)}} siblings={${num(v, "siblings", 1)}} defaultPage={1} />`,
}

export function Demo({ values }: DemoProps) {
  return (
    <Pagination
      aria-label="Lot pages"
      pageCount={num(values, "pageCount", 12)}
      siblings={num(values, "siblings", 1)}
      defaultPage={1}
    />
  )
}

export function MatrixPreview() {
  return <Pagination aria-label="Lot pages preview" pageCount={3} defaultPage={2} />
}
