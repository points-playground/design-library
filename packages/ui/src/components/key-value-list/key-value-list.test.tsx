import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { KeyValueList } from "./key-value-list"

const items = [
  { id: "nights", label: "3 nights at $186", value: "$558" },
  { id: "lock", label: "Slip lock", value: "$25" },
  { id: "total", label: "Total", value: "$583", emphasis: true },
]

test("renders a description list with one dt and dd per row", () => {
  const { container } = render(<KeyValueList items={items} mono />)
  const list = container.querySelector("dl")!
  expect(list).toHaveClass("pp-key-value-list")
  expect(list).toHaveAttribute("data-align", "end")
  expect(list).toHaveAttribute("data-mono")
  const rows = list.querySelectorAll(":scope > div")
  expect(rows).toHaveLength(3)
  expect(rows[0].querySelector("dt")).toHaveTextContent("3 nights at $186")
  expect(rows[0].querySelector("dd")).toHaveTextContent("$558")
  expect(screen.getAllByRole("term")).toHaveLength(3)
  expect(screen.getAllByRole("definition")).toHaveLength(3)
})

test("marks the emphasis row and carries tone and density", () => {
  const { container } = render(<KeyValueList items={items} tone="inverse" density="compact" align="start" />)
  const list = container.querySelector("dl")!
  expect(list).toHaveAttribute("data-tone", "inverse")
  expect(list).toHaveAttribute("data-density", "compact")
  expect(list).toHaveAttribute("data-align", "start")
  expect(list).not.toHaveAttribute("data-mono")
  expect(screen.getByText("Total").parentElement).toHaveAttribute("data-emphasis")
  expect(screen.getByText("Slip lock").parentElement).not.toHaveAttribute("data-emphasis")
})
