import {
  createChange,
  createFocusRecovery,
  createRovingFocus,
  createSelection,
  definePrimitive,
  type ChangeDetails,
} from "@ui-sdk/core"

export interface FilterFacet {
  value: string
  label: string
  count?: number
}

// "clear-all" isn't in the shared vocabulary.
export type FilterBarValueChangeReason = "item-press" | "clear-all" | "imperative"

export interface FilterBarOptions {
  facets?: readonly FilterFacet[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[], details: ChangeDetails<FilterBarValueChangeReason>) => void
}

export interface FilterBarState {
  value: string[]
  focused: string | null
  facets: readonly FilterFacet[]
}

export const filterBar = definePrimitive({
  name: "filter-bar",
  options: {
    facets: "value",
    value: "list",
    defaultValue: "list",
    onValueChange: "callback",
  },
  controlled: ["value"],
  state: (options: FilterBarOptions): FilterBarState => ({
    value: options.value ?? options.defaultValue ?? [],
    focused: null,
    facets: options.facets ?? [],
  }),
  sync: (options) => ({
    ...(options.value === undefined ? {} : { value: options.value }),
    ...(options.facets === undefined ? {} : { facets: options.facets }),
  }),
  api: (context) => {
    const change = createChange(context)
    const roving = createRovingFocus<FilterBarState, { value: string }>(context, {
      slot: "chip",
      key: "focused",
      orientation: () => "horizontal",
    })
    const selection = createSelection(context, {
      key: "value",
      set: (value, details) => change("value", value, details),
      order: () => context.store.get().facets.map((facet) => facet.value),
      multiple: () => true,
    })
    const recovery = createFocusRecovery({
      fallback: () => roving.items()[0]?.el,
    })
    const known = (value: string) => {
      const facets = context.store.get().facets
      if (!facets.some((facet) => facet.value === value)) {
        throw new Error(
          `No filter "${value}". Filters: ${facets.map((facet) => facet.label).join(", ")}.`,
        )
      }
    }
    return {
      roving,
      selection,
      recovery,
      items: () => context.store.get().facets.map(({ value, label }) => ({ value, label })),
      toggle(value: string, event?: Event) {
        known(value)
        selection.toggle(value, { reason: event ? "item-press" : "imperative", event })
        return context.store.get().value.includes(value)
      },
      setValue(value: string[]) {
        value.forEach(known)
        return change("value", [...value], { reason: "imperative" })
      },
      clear(event?: Event) {
        return change("value", [], { reason: event ? "clear-all" : "imperative", event })
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      role: "group",
    }),
    list: slot({
      role: "toolbar",
      keys: { none: "Each chip handles its own arrow keys through roving focus." },
    }),
    chip: slot<{ value: string }, { pressed: boolean }>({
      role: "button",
      focus: "roving",
      props: { value: "string" },
      state: (state, part) => ({ pressed: state.value.includes(part.key) }),
      attrs: (state, part) => ({
        type: "button",
        "aria-pressed": String(state.value.includes(part.key)),
        tabindex: part.api.roving.tabIndex(state, part),
        "data-pressed": state.value.includes(part.key) ? "" : undefined,
      }),
      press: ({ api, key }, event) => {
        api.toggle(key, event)
      },
      on: {
        keydown: (event, { el, api }) => {
          if (el) api.roving.keydown(event as KeyboardEvent, el)
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
    count: slot({
      attrs: () => ({ "aria-hidden": "true" }),
    }),
    clear: slot({
      role: "button",
      focus: "native",
      present: (state) => state.value.length > 0,
      attrs: () => ({ type: "button" }),
      press: ({ api }, event) => {
        api.clear(event ?? new Event("press"))
      },
      bind: (el, part) => part.api.recovery.bind(el, part),
    }),
  }),
  agent: {
    actions: ["toggle", "setValue", "clear"],
    items: (api) => api.items(),
  },
})
