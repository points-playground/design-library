import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

const root = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@pp\/tokens$/, replacement: root("./packages/tokens/src/index.ts") },
      { find: /^@pp\/ui$/, replacement: root("./packages/ui/src/index.ts") },
      { find: /^@pp\/ui\/(.*)$/, replacement: root("./packages/ui/src/$1") },
    ],
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    css: false,
    include: ["packages/**/*.test.{ts,tsx}", "apps/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    testTimeout: 20000,
  },
})
