import { MapPin, Sparkles } from "lucide-react"
import { useRef, useState } from "react"
import { Button } from "../button/button"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Tag, TagGroup, type TagTone } from "./tag"

export const meta: DemoMeta = {
  slug: "tag",
  name: "Tag",
  category: "Forms and inputs",
  description: "A chip you can act on. Toggle a filter on and off, or remove a city from a saved search with its X, Backspace or Delete. Badge stays the static label.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/button"],
  keyboard: [
    { keys: "Tab", action: "Moves to each tag, then to its remove button" },
    { keys: "Enter or Space", action: "Toggles a selectable tag, or presses remove" },
    { keys: "Backspace or Delete", action: "Removes the focused tag" },
  ],
  controls: {
    mode: { type: "select", label: "Mode", options: ["removable", "toggle"], default: "removable" },
    tone: { type: "select", label: "Tone", options: ["neutral", "accent", "highlight"], default: "neutral" },
    size: { type: "select", label: "Size", options: ["sm", "md"], default: "md" },
    icon: { type: "boolean", label: "Leading icon", default: false },
    disabled: { type: "boolean", label: "Disabled", default: false },
  },
  code: (v) =>
    str(v, "mode", "removable") === "toggle"
      ? `<Tag tone="${str(v, "tone", "neutral")}" selected={newOnly} onClick={() => setNewOnly(!newOnly)}>\n  Filed this week\n</Tag>`
      : `<TagGroup aria-label="Cities in this search">\n  {cities.map((city) => (\n    <Tag key={city} tone="${str(v, "tone", "neutral")}" onRemove={() => remove(city)}>\n      {city}\n    </Tag>\n  ))}\n</TagGroup>`,
}

const CITIES = ["Austin", "Houston", "San Antonio", "Round Rock", "Pflugerville"]
const FILTERS = ["Filed this week", "Owner matched", "Mixed beverage", "Has patio"]

export function Demo({ values }: DemoProps) {
  const [cities, setCities] = useState(CITIES)
  const [active, setActive] = useState<string[]>(["Filed this week"])
  const [status, setStatus] = useState("")
  const group = useRef<HTMLUListElement>(null)
  const tone = str(values, "tone", "neutral") as TagTone
  const size = str(values, "size", "md") as "sm" | "md"
  const disabled = bool(values, "disabled")
  const icon = bool(values, "icon")

  const remove = (city: string, index: number) => {
    const next = cities.filter((item) => item !== city)
    setCities(next)
    setStatus(`Removed ${city}. ${next.length} ${next.length === 1 ? "city" : "cities"} left in the search.`)
    requestAnimationFrame(() => {
      const buttons = group.current?.querySelectorAll<HTMLButtonElement>(".pp-tag-remove")
      buttons?.[Math.min(index, buttons.length - 1)]?.focus()
    })
  }

  if (str(values, "mode", "removable") === "toggle") {
    return (
      <div className="pp-demo-stack">
        <TagGroup aria-label="Filing filters">
          {FILTERS.map((filter) => (
            <Tag
              key={filter}
              tone={tone}
              size={size}
              icon={icon ? Sparkles : undefined}
              disabled={disabled}
              selected={active.includes(filter)}
              onClick={() => {
                const on = !active.includes(filter)
                setActive(on ? [...active, filter] : active.filter((item) => item !== filter))
                setStatus(`${on ? "Added" : "Cleared"} the ${filter} filter`)
              }}
            >
              {filter}
            </Tag>
          ))}
        </TagGroup>
        <output className="pp-tag-demo-status">{status || `Filters on: ${active.join(", ") || "none"}`}</output>
      </div>
    )
  }

  return (
    <div className="pp-demo-stack">
      <TagGroup aria-label="Cities in this search" ref={group}>
        {cities.map((city, index) => (
          <Tag
            key={city}
            tone={tone}
            size={size}
            icon={icon ? MapPin : undefined}
            disabled={disabled}
            onRemove={() => remove(city, index)}
          >
            {city}
          </Tag>
        ))}
      </TagGroup>
      <output className="pp-tag-demo-status">
        {cities.length === 0 ? (
          <>
            No cities left.{" "}
            <Button variant="secondary" size="sm" onClick={() => setCities(CITIES)}>
              Restore all five
            </Button>
          </>
        ) : (
          status || "Remove a city with its X, Backspace or Delete"
        )}
      </output>
    </div>
  )
}

export function MatrixPreview() {
  return (
    <TagGroup aria-label="Tag preview">
      <Tag onRemove={() => {}}>Austin</Tag>
      <Tag selected onClick={() => {}}>
        Filed this week
      </Tag>
      <Tag tone="accent" onClick={() => {}} selected={false}>
        Owner matched
      </Tag>
      <Tag tone="highlight" size="sm" onRemove={() => {}}>
        Lot 214
      </Tag>
    </TagGroup>
  )
}
