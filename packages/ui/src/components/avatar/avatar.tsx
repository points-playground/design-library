"use client"

import { Avatar as SdkAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar"
import { cx } from "../../lib/cx"

export type AvatarTone = "accent" | "ink" | "outline-highlight"

export interface AvatarProps {
  name: string
  src?: string
  size?: "sm" | "md" | "lg"
  tone?: AvatarTone
  className?: string
}

export function initialsOf(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const letters = words.length > 1 ? [words[0][0], words[words.length - 1][0]] : [words[0]?.[0] ?? "", words[0]?.[1] ?? ""]
  return letters.join("").toUpperCase()
}

export function Avatar({ name, src, size = "md", tone = "accent", className }: AvatarProps) {
  return (
    <SdkAvatar
      role="img"
      aria-label={name}
      data-size={size}
      data-tone={tone}
      className={cx("pp-avatar", className)}
    >
      {src && <AvatarImage className="pp-avatar-image" src={src} alt="" />}
      <AvatarFallback className="pp-avatar-fallback" aria-hidden="true">
        {initialsOf(name)}
      </AvatarFallback>
    </SdkAvatar>
  )
}
