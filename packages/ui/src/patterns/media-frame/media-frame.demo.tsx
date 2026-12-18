import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { MediaFrame } from "./media-frame"

export const meta: DemoMeta = {
  slug: "media-frame",
  name: "Media frame",
  category: "Data and product patterns",
  description: "A cropped product photo at a fixed aspect ratio with an optional caption chip. No shadow and no scrim, so the photo carries the frame.",
  usedBy: ["opening-radar", "iron-sniper", "park-slip-maps", "estate-comp"],
  uiSdk: ["@ui-sdk/react/primitive"],
  keyboard: [],
  controls: {
    photo: {
      type: "select",
      label: "Photo",
      options: ["slipmap-aerial", "estate-credenza", "iron-sniper-loader", "opening-radar-storefront"],
      default: "slipmap-aerial",
    },
    aspect: { type: "select", label: "Aspect", options: ["4/3", "5/4", "16/11", "16/9", "1/1"], default: "4/3" },
    caption: { type: "text", label: "Caption", default: "Pilot House Marina, Key Largo" },
    captionMono: { type: "boolean", label: "Mono caption", default: false },
    captionPlacement: { type: "select", label: "Caption place", options: ["bottom-start", "top-start"], default: "bottom-start" },
    radius: { type: "select", label: "Radius", options: ["lg", "md", "none"], default: "lg" },
  },
  code: (v) =>
    `<MediaFrame\n  src="/photos/${str(v, "photo", "slipmap-aerial")}.jpg"\n  alt="${alts[str(v, "photo", "slipmap-aerial")] ?? ""}"\n  aspect="${str(v, "aspect", "4/3")}"\n  caption="${str(v, "caption")}"${bool(v, "captionMono") ? "\n  captionMono" : ""}\n  radius="${str(v, "radius", "lg")}"\n/>`,
}

const alts: Record<string, string> = {
  "slipmap-aerial": "Aerial view of the slips at Pilot House Marina",
  "estate-credenza": "Mid-century walnut credenza from the Hale estate",
  "iron-sniper-loader": "Used wheel loader on an auction yard near Columbus",
  "opening-radar-storefront": "Storefront of a restaurant opening soon in Austin",
}

export function Demo({ values }: DemoProps) {
  const photo = str(values, "photo", "slipmap-aerial")
  return (
    <div style={{ maxWidth: 420, width: "100%" }}>
      <MediaFrame
        src={`/photos/${photo}.jpg`}
        alt={alts[photo] ?? ""}
        aspect={str(values, "aspect", "4/3")}
        caption={str(values, "caption") || undefined}
        captionMono={bool(values, "captionMono")}
        captionPlacement={str(values, "captionPlacement", "bottom-start") as "top-start" | "bottom-start"}
        radius={str(values, "radius", "lg") as "none" | "md" | "lg"}
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ maxWidth: 240, width: "100%" }}>
      <MediaFrame
        src="/photos/estate-credenza.jpg"
        alt={alts["estate-credenza"]}
        aspect="16/11"
        caption="Lot 88, $1,150"
        captionMono
        radius="md"
      />
    </div>
  )
}
