import { str, type DemoMeta, type DemoProps } from "../../demo"
import { Avatar, type AvatarTone } from "./avatar"

export const meta: DemoMeta = {
  slug: "avatar",
  name: "Avatar",
  category: "Primitives",
  description: "A person or permit shown as a photo with an initials fallback, named for screen readers and agents.",
  usedBy: ["opening-radar", "park-slip-maps"],
  uiSdk: ["@ui-sdk/react/avatar"],
  keyboard: [],
  controls: {
    name: { type: "text", label: "Name", default: "Carla Reyes" },
    tone: { type: "select", label: "Tone", options: ["accent", "ink", "outline-highlight"], default: "accent" },
    size: { type: "select", label: "Size", options: ["sm", "md", "lg"], default: "lg" },
  },
  code: (v) => `<Avatar name="${str(v, "name")}" tone="${str(v, "tone", "accent")}" size="${str(v, "size", "lg")}" />`,
}

export function Demo({ values }: DemoProps) {
  return (
    <Avatar
      name={str(values, "name", "Carla Reyes")}
      tone={str(values, "tone", "accent") as AvatarTone}
      size={str(values, "size", "lg") as "sm" | "md" | "lg"}
    />
  )
}

export function MatrixPreview() {
  return (
    <div className="pp-demo-row">
      <Avatar name="Carla Reyes" />
      <Avatar name="Rhea Kowalski" tone="ink" />
      <Avatar name="Mixed beverage" tone="outline-highlight" />
    </div>
  )
}
