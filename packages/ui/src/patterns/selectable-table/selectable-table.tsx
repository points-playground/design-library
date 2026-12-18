"use client"

import { createParts, type PartProps } from "@ui-sdk/react/primitive"
import { useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react"
import { cx } from "../../lib/cx"
import {
  cellKey,
  selectableTable,
  type SelectableTableOptions,
} from "../../primitives/selectable-table"

const parts = createParts(selectableTable, {
  root: "table",
  caption: "caption",
  head: "thead",
  headerRow: "tr",
  header: "th",
  body: "tbody",
  row: "tr",
  cell: "td",
  foot: "tfoot",
  footRow: "tr",
  footCell: "td",
})

export const SelectableTableRoot = parts.Root
export const SelectableTableRow = parts.Row
export const SelectableTableCell = parts.Cell

export interface TableColumn<T> {
  id: string
  header: ReactNode
  cell: (row: T) => ReactNode
  align?: "start" | "end"
  width?: string
  // Drops the column while the table's container is narrower than this many pixels.
  hideBelow?: number
}

function useContainerWidth(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [width, setWidth] = useState<number | null>(null)
  useLayoutEffect(() => {
    const parent = ref.current?.parentElement
    if (!enabled || !parent || typeof ResizeObserver === "undefined") return
    const measure = () => setWidth(parent.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [ref, enabled])
  return width
}

export type SelectableTableVariant = "card" | "ledger"

export type SelectableTableProps<T> = Omit<SelectableTableOptions, "items" | "columns"> & {
  rows: readonly T[]
  getRowId: (row: T) => string
  getRowLabel: (row: T) => string
  columns: readonly TableColumn<T>[]
  "aria-label": string
  variant?: SelectableTableVariant
  footer?: ReactNode | ((column: TableColumn<T>) => ReactNode)
  caption?: ReactNode
  className?: string
} & Omit<PartProps<"table">, "defaultValue" | "className" | "children">

export function SelectableTable<T>({
  rows,
  getRowId,
  getRowLabel,
  columns: allColumns,
  variant = "card",
  footer,
  caption,
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: SelectableTableProps<T>) {
  const items = useMemo(
    () => rows.map((row) => ({ value: getRowId(row), label: getRowLabel(row) })),
    [rows, getRowId, getRowLabel],
  )
  const tableRef = useRef<HTMLTableElement>(null)
  const responsive = allColumns.some((column) => column.hideBelow !== undefined)
  const containerWidth = useContainerWidth(tableRef, responsive)
  const columns = useMemo(
    () =>
      containerWidth === null
        ? allColumns
        : allColumns.filter((column) => column.hideBelow === undefined || containerWidth >= column.hideBelow),
    [allColumns, containerWidth],
  )
  const columnIds = useMemo(() => columns.map((column) => column.id), [columns])
  return (
    <parts.Root
      ref={tableRef}
      items={items}
      columns={columnIds}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      data-variant={variant}
      data-condensed={columns.length < allColumns.length ? "" : undefined}
      className={cx("pp-selectable-table", className)}
      {...props}
    >
      {caption !== undefined && <parts.Caption className="pp-selectable-table-caption">{caption}</parts.Caption>}
      <colgroup>
        {columns.map((column) => (
          <col key={column.id} style={column.width ? { width: column.width } : undefined} />
        ))}
      </colgroup>
      <parts.Head>
        <parts.HeaderRow>
          {columns.map((column) => (
            <parts.Header
              key={column.id}
              column={column.id}
              scope="col"
              data-align={column.align ?? "start"}
              className="pp-selectable-table-header"
            >
              {column.header}
            </parts.Header>
          ))}
        </parts.HeaderRow>
      </parts.Head>
      <parts.Body>
        {rows.map((row, rowIndex) => {
          const id = getRowId(row)
          return (
            <parts.Row key={id} value={id} className="pp-selectable-table-row">
              {columns.map((column) => (
                <parts.Cell
                  key={column.id}
                  value={cellKey(id, column.id)}
                  row={id}
                  column={column.id}
                  rowIndex={rowIndex}
                  data-align={column.align ?? "start"}
                  className="pp-selectable-table-cell"
                >
                  {column.cell(row)}
                </parts.Cell>
              ))}
            </parts.Row>
          )
        })}
      </parts.Body>
      {footer !== undefined && (
        <parts.Foot>
          <parts.FootRow className="pp-selectable-table-total">
            {typeof footer === "function" ? (
              columns.map((column) => (
                <parts.FootCell
                  key={column.id}
                  data-align={column.align ?? "start"}
                  className="pp-selectable-table-cell"
                >
                  {footer(column)}
                </parts.FootCell>
              ))
            ) : (
              <parts.FootCell colSpan={columns.length} className="pp-selectable-table-cell">
                {footer}
              </parts.FootCell>
            )}
          </parts.FootRow>
        </parts.Foot>
      )}
    </parts.Root>
  )
}
