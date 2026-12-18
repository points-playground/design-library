import {
  createChange,
  createRovingFocus,
  createSelection,
  definePrimitive,
  type ChangeDetails,
} from "@ui-sdk/core"

export type NightStatus = "open" | "booked" | "repair" | "peak"

export interface RateNight {
  date: string
  weekday: string
  day: number
  price: number
  status: NightStatus
}

export interface StayRange {
  start: string
  end: string
}

export type PriceRateGridValueChangeReason = "item-press" | "list-navigation" | "imperative"

export interface PriceRateGridOptions {
  nights?: readonly RateNight[]
  value?: StayRange | null
  defaultValue?: StayRange | null
  onValueChange?: (value: StayRange | null, details: ChangeDetails<PriceRateGridValueChangeReason>) => void
}

export interface PriceRateGridState {
  value: StayRange | null
  selected: string[]
  focused: string | null
  nights: readonly RateNight[]
}

export const isBookable = (night: RateNight | undefined) =>
  night !== undefined && (night.status === "open" || night.status === "peak")

function datesIn(nights: readonly RateNight[], value: StayRange | null) {
  if (!value) return []
  const start = nights.findIndex((night) => night.date === value.start)
  const end = nights.findIndex((night) => night.date === value.end)
  if (start === -1 || end === -1) return []
  return nights.slice(Math.min(start, end), Math.max(start, end) + 1).map((night) => night.date)
}

export function stayTotal(nights: readonly RateNight[], value: StayRange | null) {
  const dates = datesIn(nights, value)
  const total = nights
    .filter((night) => dates.includes(night.date))
    .reduce((sum, night) => sum + night.price, 0)
  return { nights: dates.length, total }
}

const sameRange = (a: StayRange | null, b: StayRange | null) =>
  a === b || (a !== null && b !== null && a.start === b.start && a.end === b.end)

export const priceRateGrid = definePrimitive({
  name: "price-rate-grid",
  options: {
    nights: "value",
    value: "value",
    defaultValue: "value",
    onValueChange: "callback",
  },
  controlled: ["value"],
  state: (options: PriceRateGridOptions): PriceRateGridState => {
    const nights = options.nights ?? []
    const value = options.value ?? options.defaultValue ?? null
    return { value, selected: datesIn(nights, value), focused: null, nights }
  },
  sync: (options) => ({
    ...(options.value === undefined ? {} : { value: options.value }),
    ...(options.nights === undefined ? {} : { nights: options.nights }),
  }),
  api: (context) => {
    const { store } = context
    const change = createChange(context)

    let derivedFrom = { value: store.get().value, nights: store.get().nights }
    context.onDestroy(
      store.subscribe(() => {
        const { value, nights } = store.get()
        if (value === derivedFrom.value && nights === derivedFrom.nights) return
        derivedFrom = { value, nights }
        store.set({ selected: datesIn(nights, value) })
      }),
    )

    const nightOf = (date: string) => store.get().nights.find((night) => night.date === date)
    const order = () => store.get().nights.map((night) => night.date)

    const request = (
      dates: readonly string[],
      details: { reason: PriceRateGridValueChangeReason; event?: Event },
    ) => {
      if (dates.length === 0) return change("value", null, details)
      const all = order()
      const indexes = dates.map((date) => all.indexOf(date)).sort((a, b) => a - b)
      const from = indexes[0]!
      const to = indexes.at(-1)!
      const span = all.slice(from, to + 1)
      if (!span.every((date) => isBookable(nightOf(date)))) return false
      const next = { start: all[from]!, end: all[to]! }
      if (sameRange(next, store.get().value)) return false
      return change("value", next, details)
    }

    const roving = createRovingFocus<PriceRateGridState, { value: string }>(context, {
      slot: "night",
      key: "focused",
      orientation: () => "horizontal",
      disabled: (item) => !isBookable(nightOf(item.key)),
    })

    const selection = createSelection<
      PriceRateGridOptions,
      PriceRateGridState,
      "selected",
      PriceRateGridValueChangeReason
    >(context, {
      key: "selected",
      set: (dates, details) => request(dates, details),
      order,
      multiple: () => true,
      selectable: (date) => isBookable(nightOf(date)),
    })

    const pick = (date: string, event?: MouseEvent | KeyboardEvent) => {
      const details = { reason: "item-press" as const, event }
      if (event?.shiftKey && store.get().selected.length > 0) {
        selection.extend(date, { ...details, from: store.get().focused, additive: false })
      } else {
        selection.choose(date, details)
      }
    }

    return {
      roving,
      selection,
      pick,
      keydown(event: KeyboardEvent, el: HTMLElement, date: string) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          pick(date, event)
          return
        }
        const moved = roving.keydown(event, el)
        if (moved?.shift && isBookable(nightOf(moved.key))) {
          selection.extend(moved.key, {
            from: moved.from,
            additive: false,
            reason: "list-navigation",
            event,
          })
        }
      },
      selectRange(start: string, end: string) {
        const all = order()
        const missing = [start, end].find((date) => !all.includes(date))
        if (missing) {
          throw new Error(`No night "${missing}". Nights run from ${all[0]} to ${all.at(-1)}.`)
        }
        const span = datesIn(store.get().nights, { start, end })
        const blocked = span.filter((date) => !isBookable(nightOf(date)))
        if (blocked.length > 0) {
          throw new Error(`Can't book across ${blocked.join(", ")}: those nights are booked or under repair.`)
        }
        const accepted = request(span, { reason: "imperative" })
        return accepted || sameRange(store.get().value, { start: span[0]!, end: span.at(-1)! })
      },
      clear() {
        return change("value", null, { reason: "imperative" })
      },
    }
  },
  slots: (slot) => ({
    root: slot({}),
    list: slot({
      role: "listbox",
      keys: { none: "Each night handles its own arrow keys through roving focus." },
      attrs: () => ({ "aria-multiselectable": "true", "aria-orientation": "horizontal" }),
    }),
    night: slot<{ value: string }, { selected: boolean; bookable: boolean; status: NightStatus }>({
      role: "option",
      focus: "roving",
      props: { value: "string" },
      state: (state, part) => {
        const night = state.nights.find((item) => item.date === part.key)
        return {
          selected: state.selected.includes(part.key),
          bookable: isBookable(night),
          status: night?.status ?? "open",
        }
      },
      attrs: (state, part) => {
        const night = state.nights.find((item) => item.date === part.key)
        const selected = state.selected.includes(part.key)
        return {
          "aria-selected": String(selected),
          "aria-disabled": isBookable(night) ? undefined : "true",
          tabindex: part.api.roving.tabIndex(state, part),
          "data-status": night?.status,
          "data-selected": selected ? "" : undefined,
          "data-range-start": selected && state.selected[0] === part.key ? "" : undefined,
          "data-range-end": selected && state.selected.at(-1) === part.key ? "" : undefined,
        }
      },
      press: ({ api, key }, event) => api.pick(key, event as MouseEvent | undefined),
      on: {
        keydown: (event, { el, api, key }) => {
          if (el) api.keydown(event as KeyboardEvent, el, key)
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    summary: slot<object, { nights: number; total: number }>({
      role: "status",
      state: (state) => stayTotal(state.nights, state.value),
    }),
  }),
  agent: {
    actions: ["selectRange", "clear"],
  },
})
