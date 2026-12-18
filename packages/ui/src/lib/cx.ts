type ClassValue = string | false | null | undefined

export function cx(...values: ClassValue[]) {
  return values.filter(Boolean).join(" ")
}

type StatefulClass<S> = string | ((state: S) => string | undefined) | undefined

export function withClass<S>(base: string, className: StatefulClass<S>): string | ((state: S) => string) {
  if (typeof className === "function") return (state: S) => cx(base, className(state))
  return cx(base, className)
}
