"use client"

import { Checkbox as SdkCheckbox, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { createParts, type PartProps } from "@ui-sdk/react/primitive"
import { Check, Minus } from "lucide-react"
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
  getRowDisabled?: (row: T) => boolean
  selectAllLabel?: string
} & Omit<PartProps<"table">, "defaultValue" | "className" | "children">

const SELECT_COLUMN = "__select"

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
  selectionMode = "single",
  values,
  defaultValues,
  onValuesChange,
  getRowDisabled,
  selectAllLabel = "Select all rows",
  className,
  ...props
}: SelectableTableProps<T>) {
  const multiple = selectionMode === "multiple"
  const [ownValues, setOwnValues] = useState<readonly string[]>(defaultValues ?? [])
  const selectedValues = values ?? ownValues
  const setValues = (next: string[], details: Parameters<NonNullable<typeof onValuesChange>>[1]) => {
    if (values === undefined) setOwnValues(next)
    onValuesChange?.(next, details)
  }
  const disabledRows = useMemo(
    () => (getRowDisabled ? rows.filter((row) => getRowDisabled(row)).map(getRowId) : []),
    [rows, getRowDisabled, getRowId],
  )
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
  const columnIds = useMemo(
    () => [...(multiple ? [SELECT_COLUMN] : []), ...columns.map((column) => column.id)],
    [columns, multiple],
  )
  const selectable = items.map((item) => item.value).filter((id) => !disabledRows.includes(id))
  const chosen = selectable.filter((id) => selectedValues.includes(id))
  const allState: boolean | "indeterminate" =
    chosen.length === 0 ? false : chosen.length === selectable.length ? true : "indeterminate"
  return (
    <parts.Root
      ref={tableRef}
      items={items}
      columns={columnIds}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      selectionMode={selectionMode}
      values={multiple ? selectedValues : undefined}
      onValuesChange={multiple ? (next, details) => setValues(next, details) : undefined}
      disabledRows={disabledRows}
      data-variant={variant}
      data-selection={selectionMode}
      data-condensed={columns.length < allColumns.length ? "" : undefined}
      className={cx("pp-selectable-table", className)}
      {...props}
    >
      {caption !== undefined && <parts.Caption className="pp-selectable-table-caption">{caption}</parts.Caption>}
      <colgroup>
        {multiple && <col className="pp-selectable-table-select-col" />}
        {columns.map((column) => (
          <col key={column.id} style={column.width ? { width: column.width } : undefined} />
        ))}
      </colgroup>
      <parts.Head>
        <parts.HeaderRow>
          {multiple && (
            <parts.Header column={SELECT_COLUMN} scope="col" className="pp-selectable-table-header pp-selectable-table-select">
              <SdkCheckbox
                className="pp-checkbox"
                aria-label={selectAllLabel}
                checked={allState}
                disabled={selectable.length === 0}
                onCheckedChange={() =>
                  setValues(allState === true ? [] : selectable, { reason: "imperative" } as Parameters<NonNullable<typeof onValuesChange>>[1])
                }
              >
                <CheckboxIndicator className="pp-checkbox-indicator">
                  {allState === "indeterminate" ? <Minus strokeWidth={1.75} aria-hidden="true" /> : <Check strokeWidth={1.75} aria-hidden="true" />}
                </CheckboxIndicator>
              </SdkCheckbox>
            </parts.Header>
          )}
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
              {multiple && (
                <parts.Cell
                  value={cellKey(id, SELECT_COLUMN)}
                  row={id}
                  column={SELECT_COLUMN}
                  rowIndex={rowIndex}
                  className="pp-selectable-table-cell pp-selectable-table-select"
                >
                  <span
                    aria-hidden="true"
                    className="pp-checkbox pp-selectable-table-box"
                    data-checked={selectedValues.includes(id) ? "" : undefined}
                    data-disabled={disabledRows.includes(id) ? "" : undefined}
                  >
                    {selectedValues.includes(id) && <Check strokeWidth={1.75} aria-hidden="true" />}
                  </span>
                </parts.Cell>
              )}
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
            {multiple && typeof footer === "function" && <parts.FootCell className="pp-selectable-table-cell" />}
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
              <parts.FootCell colSpan={columnIds.length} className="pp-selectable-table-cell">
                {footer}
              </parts.FootCell>
            )}
          </parts.FootRow>
        </parts.Foot>
      )}
    </parts.Root>
  )
}
