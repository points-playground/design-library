import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { ShareLinkBar } from "./share-link-bar"

export const meta: DemoMeta = {
  slug: "share-link-bar",
  name: "Share link bar",
  category: "Forms and inputs",
  description:
    "A read-only monospace URL with a one-press copy button that turns into a clear Copied state, and an optional open-in-new-tab button. For private proof links.",
  usedBy: ["opening-radar", "iron-sniper", "estate-comp"],
  uiSdk: ["@ui-sdk/react/field", "@ui-sdk/react/input", "@ui-sdk/react/button", "@ui-sdk/react/tooltip"],
  behaviors: ["Selects the URL on focus", "Announces Copied", "Resets after 2s"],
  keyboard: [
    { keys: "Tab", action: "Moves from the URL to Copy link and Open" },
    { keys: "Enter or Space", action: "Copies the link" },
  ],
  controls: {
    link: { type: "select", label: "Link", options: ["metro-proof", "lot-proof"], default: "metro-proof" },
    open: { type: "boolean", label: "Open button", default: true },
    size: { type: "select", label: "Size", options: ["md", "sm"], default: "md" },
  },
  code: (v) =>
    `<ShareLinkBar\n  label="Private proof link"\n  url="${URLS[str(v, "link", "metro-proof")]}"${bool(v, "open") ? "" : "\n  openHref={false}"}${str(v, "size", "md") === "sm" ? '\n  size="sm"' : ""}\n/>`,
}

const URLS: Record<string, string> = {
  "metro-proof": "https://openingradar.com/r/austin-tx?k=7Qm2xV9c",
  "lot-proof": "https://ironsniper.com/d/govdeals-18822?k=Hd4pZ1aa",
}

export function Demo({ values }: DemoProps) {
  const link = str(values, "link", "metro-proof")
  return (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <ShareLinkBar
        label="Private proof link"
        url={URLS[link] ?? URLS["metro-proof"]}
        openHref={bool(values, "open", true) ? undefined : false}
        size={str(values, "size", "md") as "md" | "sm"}
        description="Anyone with this link can view the proof page. It is not indexed by search engines."
      />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <ShareLinkBar label="Preview link" hideLabel size="sm" url="https://openingradar.com/r/austin-tx" openHref={false} copyLabel="Copy" />
    </div>
  )
}
