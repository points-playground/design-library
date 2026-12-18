import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type MediaFrameProps = Omit<PartProps<"figure">, "children" | "className"> & {
  src: string
  alt: string
  aspect?: string
  caption?: ReactNode
  captionMono?: boolean
  captionPlacement?: "top-start" | "bottom-start"
  radius?: "none" | "md" | "lg"
  loading?: "eager" | "lazy"
  priority?: boolean
  className?: string
}

export function MediaFrame({
  src,
  alt,
  aspect = "4/3",
  caption,
  captionMono,
  captionPlacement = "bottom-start",
  radius = "lg",
  loading = "lazy",
  priority,
  className,
  style,
  render,
  ...props
}: MediaFrameProps) {
  return renderElement(
    "figure",
    {
      ...props,
      className: cx("pp-media-frame", className),
      style: { aspectRatio: aspect, ...(typeof style === "object" ? style : undefined) },
      "data-radius": radius,
      children: (
        <>
          <img
            className="pp-media-frame-img"
            src={src}
            alt={alt}
            loading={priority ? "eager" : loading}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
          />
          {caption ? (
            <figcaption
              className="pp-media-frame-caption"
              data-placement={captionPlacement}
              data-mono={captionMono ? "" : undefined}
            >
              {caption}
            </figcaption>
          ) : null}
        </>
      ),
    },
    render,
  )
}
