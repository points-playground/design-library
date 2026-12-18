"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { Check, Copy, ExternalLink } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Button } from "../button/button"
import { IconButton } from "../icon-button/icon-button"
import { Tooltip } from "../tooltip/tooltip"

export type ShareLinkCopyState = "idle" | "copied" | "failed"

export interface ShareLinkBarProps {
  url: string
  label?: string
  hideLabel?: boolean
  description?: ReactNode
  copyLabel?: string
  copiedLabel?: string
  openHref?: string | false
  openLabel?: string
  copiedDuration?: number
  onCopy?: (url: string) => void
  size?: "md" | "sm"
  className?: string
}

async function writeClipboard(text: string, input: HTMLInputElement | null) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    input?.select()
    return document.execCommand?.("copy") ?? false
  }
}

export function ShareLinkBar({
  url,
  label = "Share link",
  hideLabel,
  description,
  copyLabel = "Copy link",
  copiedLabel = "Copied",
  openHref,
  openLabel = "Open link in a new tab",
  copiedDuration = 2000,
  onCopy,
  size = "md",
  className,
}: ShareLinkBarProps) {
  const [state, setState] = useState<ShareLinkCopyState>("idle")
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (state === "idle") return
    const timer = setTimeout(() => setState("idle"), copiedDuration)
    return () => clearTimeout(timer)
  }, [state, copiedDuration])

  const copy = async () => {
    const ok = await writeClipboard(url, input.current)
    setState(ok ? "copied" : "failed")
    if (ok) onCopy?.(url)
    else input.current?.select()
  }

  const href = openHref === false ? undefined : (openHref ?? url)

  return (
    <Field className={cx("pp-share-link-bar", className)} data-size={size}>
      <FieldLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</FieldLabel>
      <div className="pp-share-link-bar-row">
        <Input
          ref={input}
          className="pp-input pp-share-link-bar-input"
          value={url}
          readOnly
          spellCheck={false}
          onFocus={(event) => event.currentTarget.select()}
        />
        <Button
          variant="secondary"
          size={size === "sm" ? "sm" : "md"}
          className="pp-share-link-bar-copy"
          data-copied={state === "copied" ? "" : undefined}
          onClick={copy}
        >
          {state === "copied" ? <Check aria-hidden="true" strokeWidth={1.75} /> : <Copy aria-hidden="true" strokeWidth={1.75} />}
          <span>{state === "copied" ? copiedLabel : copyLabel}</span>
        </Button>
        {href && (
          <Tooltip content="Open">
            <IconButton
              icon={ExternalLink}
              variant="secondary"
              size={size === "sm" ? "sm" : "md"}
              aria-label={openLabel}
              render={<a href={href} target="_blank" rel="noreferrer" />}
            />
          </Tooltip>
        )}
      </div>
      <span className="pp-visually-hidden" aria-live="polite">
        {state === "copied" ? "Link copied to the clipboard" : state === "failed" ? "Copy failed. The link is selected, press Control C to copy it." : ""}
      </span>
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
    </Field>
  )
}
