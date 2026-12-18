"use client"

import {
  Timeline as SdkTimeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem as SdkTimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@ui-sdk/react/timeline"
import type { ReactNode } from "react"
import { cx } from "../../lib/cx"

export type TimelineTone = "neutral" | "accent" | "positive" | "warning" | "danger" | "info"
export type TimelineDensity = "comfortable" | "compact"

export interface TimelineProps {
  "aria-label": string
  density?: TimelineDensity
  feed?: boolean
  busy?: boolean
  className?: string
  children?: ReactNode
}

export function Timeline({ density = "comfortable", feed, busy, className, children, ...props }: TimelineProps) {
  return (
    <SdkTimeline
      aria-label={props["aria-label"]}
      feed={feed}
      busy={busy}
      loop={false}
      className={cx("pp-timeline", className)}
      data-density={density}
    >
      {children}
    </SdkTimeline>
  )
}

export interface TimelineItemProps {
  title: ReactNode
  time: ReactNode
  dateTime: string
  tone?: TimelineTone
  source?: ReactNode
  meta?: ReactNode
  value?: string
  children?: ReactNode
}

export function TimelineItem({ title, time, dateTime, tone = "neutral", source, meta, value, children }: TimelineItemProps) {
  return (
    <SdkTimelineItem value={value} className="pp-timeline-item" data-tone={tone}>
      <TimelineTime dateTime={dateTime} className="pp-timeline-time">
        {time}
      </TimelineTime>
      <TimelineMarker className="pp-timeline-marker" />
      <TimelineConnector className="pp-timeline-connector" />
      <div className="pp-timeline-content">
        <div className="pp-timeline-heading">
          <TimelineTitle className="pp-timeline-title">{title}</TimelineTitle>
          {source && <span className="pp-timeline-source">{source}</span>}
        </div>
        {children && <TimelineDescription className="pp-timeline-body" render={<div />}>{children}</TimelineDescription>}
        {meta && <div className="pp-timeline-meta">{meta}</div>}
      </div>
    </SdkTimelineItem>
  )
}
