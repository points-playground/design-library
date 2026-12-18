import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { describe, expect, test } from "vitest"

// Next.js Server Components crash when a module in the @pp/ui barrel calls a
// client-only React API at import or render time without "use client".
// useId, useMemo, useCallback and use are allowed on the server, so they are not listed.
const CLIENT_ONLY =
  /\b(createContext|useContext|useState|useReducer|useEffect|useLayoutEffect|useInsertionEffect|useRef|useImperativeHandle|useSyncExternalStore|useTransition|useDeferredValue|useOptimistic|useActionState|useFormStatus)\b/

const ROOT = join(__dirname, "..")
const UI = join(ROOT, "packages/ui/src")

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sources(path)
    return /\.tsx?$/.test(name) && !/\.(test|demo)\.tsx?$/.test(name) ? [path] : []
  })
}

const STRING_OR_COMMENT = /(["'`])(?:\\.|(?!\1).)*\1|\/\/.*|\/\*[\s\S]*?\*\//g

describe("client boundary", () => {
  for (const file of sources(UI)) {
    const code = readFileSync(file, "utf8")
    if (!CLIENT_ONLY.test(code.replace(STRING_OR_COMMENT, ""))) continue
    test(`${relative(ROOT, file)} starts with "use client"`, () => {
      expect(code.trimStart().startsWith('"use client"')).toBe(true)
    })
  }
})
