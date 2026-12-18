import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const root = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@pp\/tokens$/, replacement: root("../../packages/tokens/src/index.ts") },
      { find: /^@pp\/ui$/, replacement: root("../../packages/ui/src/index.ts") },
      { find: /^@pp\/ui\/(.*)$/, replacement: root("../../packages/ui/src/$1") },
    ],
  },
  server: { fs: { allow: [root("../..")] } },
  build: { outDir: "dist", emptyOutDir: true, chunkSizeWarningLimit: 1600 },
})
