import { cp, readdir } from "node:fs/promises"
import { join } from "node:path"

const [from, to] = process.argv.slice(2)

async function copy(dir) {
  for (const entry of await readdir(join(from, dir), { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) await copy(path)
    else if (entry.name.endsWith(".css")) await cp(join(from, path), join(to, path))
  }
}
await copy("")
