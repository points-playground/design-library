import {
  createChange,
  createFocusRecovery,
  createRovingFocus,
  createSelection,
  definePrimitive,
  type ChangeDetails,
} from "@ui-sdk/core"

export interface TableItem {
  value: string
  label: string
}

export type SelectableTableValueChangeReason = "item-press" | "list-navigation" | "imperative"
export type SelectableTableSelectionMode = "single" | "multiple"

export interface SelectableTableOptions {
  items?: readonly TableItem[]
  columns?: readonly string[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (
    value: string | null,
    details: ChangeDetails<SelectableTableValueChangeReason>,
  ) => void
  selectionMode?: SelectableTableSelectionMode
  values?: readonly string[]
  defaultValues?: readonly string[]
  onValuesChange?: (values: string[], details: ChangeDetails<SelectableTableValueChangeReason>) => void
  disabledRows?: readonly string[]
}

export interface SelectableTableState {
  value: string | null
  values: string[]
  selected: string[]
  multiple: boolean
  disabledRows: readonly string[]
  focused: string | null
  items: readonly TableItem[]
  columns: readonly string[]
}

export interface TableCellProps {
  value: string
  row: string
  column: string
  rowIndex: number
}

const SEPARATOR = "\u001f"

export const cellKey = (row: string, column: string) => `${row}${SEPARATOR}${column}`
const rowOf = (key: string) => key.split(SEPARATOR)[0] ?? key

export const selectableTable = definePrimitive({
  name: "selectable-table",
  options: {
    items: "value",
    columns: "list",
    value: "string",
    defaultValue: "string",
    onValueChange: "callback",
    selectionMode: "string",
    values: "list",
    defaultValues: "list",
    onValuesChange: "callback",
    disabledRows: "list",
  },
  controlled: ["value", "values"],
  state: (options: SelectableTableOptions): SelectableTableState => {
    const value = options.value ?? options.defaultValue ?? null
    const values = [...(options.values ?? options.defaultValues ?? [])]
    const multiple = options.selectionMode === "multiple"
    return {
      value,
      values,
      multiple,
      disabledRows: options.disabledRows ?? [],
      selected: multiple ? values : value === null ? [] : [value],
      focused: null,
      items: options.items ?? [],
      columns: options.columns ?? [],
    }
  },
  sync: (options) => ({
    ...(options.value === undefined ? {} : { value: options.value }),
    ...(options.values === undefined ? {} : { values: [...options.values] }),
    ...(options.selectionMode === undefined ? {} : { multiple: options.selectionMode === "multiple" }),
    ...(options.disabledRows === undefined ? {} : { disabledRows: options.disabledRows }),
    ...(options.items === undefined ? {} : { items: options.items }),
    ...(options.columns === undefined ? {} : { columns: options.columns }),
  }),
  api: (context) => {
    const { store } = context
    const change = createChange(context)

    let derivedFrom: unknown = store.get().multiple ? store.get().values : store.get().value
    context.onDestroy(
      store.subscribe(() => {
        const { value, values, multiple } = store.get()
        const source = multiple ? values : value
        if (source === derivedFrom) return
        derivedFrom = source
        store.set({ selected: multiple ? [...values] : value === null ? [] : [value] })
      }),
    )
    const enabled = (row: string) => !store.get().disabledRows.includes(row)

    const roving = createRovingFocus<SelectableTableState, TableCellProps>(context, {
      slot: "cell",
      key: "focused",
      move: (event, { from, rtl }) => {
        const { items, columns } = store.get()
        const row = items.findIndex((item) => item.value === from.props.row)
        const column = columns.indexOf(from.props.column)
        const corner = event.ctrlKey || event.metaKey
        const lastRow = items.length - 1
        const lastColumn = columns.length - 1
        const to = (
          {
            ArrowRight: [row, column + (rtl ? -1 : 1)],
            ArrowLeft: [row, column + (rtl ? 1 : -1)],
            ArrowDown: [row + 1, column],
            ArrowUp: [row - 1, column],
            Home: corner ? [0, 0] : [row, 0],
            End: corner ? [lastRow, lastColumn] : [row, lastColumn],
          } as Record<string, [number, number]>
        )[event.key]
        if (!to) return undefined
        const target = items[to[0]]
        const targetColumn = columns[to[1]]
        return target && targetColumn !== undefined ? cellKey(target.value, targetColumn) : from.key
      },
    })

    const selection = createSelection<
      SelectableTableOptions,
      SelectableTableState,
      "selected",
      SelectableTableValueChangeReason
    >(context, {
      key: "selected",
      set: (selected, details) =>
        store.get().multiple ? change("values", selected, details) : change("value", selected.at(-1) ?? null, details),
      order: () => store.get().items.map((item) => item.value).filter(enabled),
      multiple: () => store.get().multiple,
      selectable: enabled,
    })

    const press = (row: string, event: Event) => {
      if (!enabled(row)) return
      if (!store.get().multiple) return selection.choose(row, { reason: "item-press", event })
      if ((event as MouseEvent).shiftKey) return selection.extend(row, { reason: "item-press", event, additive: true })
      selection.toggle(row, { reason: "item-press", event })
    }

    const recovery = createFocusRecovery<TableCellProps>({
      fallback: (lost) => {
        const cells = roving.items().filter((cell) => cell.props.column === lost.props.column)
        return (cells[lost.props.rowIndex] ?? cells.at(-1))?.el
      },
    })

    const known = (row: string) => {
      const { items } = store.get()
      if (!items.some((item) => item.value === row)) {
        throw new Error(`No row "${row}". Rows: ${items.map((item) => item.label).join(", ")}.`)
      }
    }

    return {
      roving,
      selection,
      recovery,
      items: () => store.get().items.map(({ value, label }) => ({ value, label })),
      press,
      enabled,
      select(row: string) {
        known(row)
        if (!enabled(row)) return false
        if (store.get().multiple) {
          if (!selection.isSelected(row)) selection.toggle(row, { reason: "imperative" })
        } else selection.choose(row, { reason: "imperative" })
        return store.get().selected.includes(row)
      },
      toggleAll() {
        if (!store.get().multiple) return false
        const all = store.get().items.map((item) => item.value).filter(enabled)
        const every = all.length > 0 && all.every((row) => store.get().selected.includes(row))
        return change("values", every ? [] : all, { reason: "imperative" })
      },
      clear() {
        return store.get().multiple ? change("values", [], { reason: "imperative" }) : change("value", null, { reason: "imperative" })
      },
      keydown(event: KeyboardEvent, el: HTMLElement, key: string) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          press(rowOf(key), event)
          return
        }
        if (store.get().multiple && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a") {
          event.preventDefault()
          selection.toggleAll({ reason: "item-press", event })
          return
        }
        roving.keydown(event, el)
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      role: "grid",
      attrs: (state) => ({ "aria-multiselectable": state.multiple ? "true" : undefined }),
      keys: { none: "Each cell handles the grid's arrow keys through roving focus." },
    }),
    caption: slot({}),
    head: slot({}),
    headerRow: slot({ role: "row" }),
    header: slot<{ column: string }>({
      role: "columnheader",
      props: { column: "string" },
    }),
    body: slot({}),
    row: slot<{ value: string }, { selected: boolean }>({
      role: "row",
      props: { value: "string" },
      state: (state, part) => ({ selected: state.selected.includes(part.key) }),
      attrs: (state, part) => ({
        "aria-selected": String(state.selected.includes(part.key)),
        "data-selected": state.selected.includes(part.key) ? "" : undefined,
        "aria-disabled": state.disabledRows.includes(part.key) ? "true" : undefined,
        "data-disabled": state.disabledRows.includes(part.key) ? "" : undefined,
      }),
    }),
    cell: slot<TableCellProps>({
      role: "gridcell",
      focus: "roving",
      props: { value: "string", row: "string", column: "string", rowIndex: "number" },
      attrs: (state, part) => ({
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        click: (event, { api, props }) => {
          api.press(props.row, event)
        },
        keydown: (event, { el, api, key }) => {
          if (el) api.keydown(event as KeyboardEvent, el, key)
        },
      },
      bind: (el, part) => {
        const cleanups = [part.api.roving.bind(el, part), part.api.recovery.bind(el, part)]
        return () => cleanups.forEach((cleanup) => cleanup())
      },
    }),
    foot: slot({}),
    footRow: slot({ role: "row" }),
    footCell: slot({
      role: "gridcell",
      focus: { none: "The total row is a summary; arrow keys stop at the last data row." },
    }),
  }),
  agent: {
    actions: ["select", "toggleAll", "clear"],
    closed: true,
    items: (api) => api.items(),
  },
})
