"use client"

import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  type CalendarValue,
} from "@ui-sdk/react/calendar"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useState, type ComponentProps, type ReactNode } from "react"
import { cx } from "../../lib/cx"

import type { StayRange } from "../../primitives/price-rate-grid"

export type { StayRange }

export type RateCalendarProps = Omit<
  ComponentProps<typeof Calendar>,
  "mode" | "value" | "defaultValue" | "onValueChange" | "month" | "defaultMonth" | "children" | "title"
> & {
  month: string
  rates: Readonly<Record<string, number>>
  notes?: Readonly<Record<string, string>>
  unavailable?: readonly string[]
  peak?: readonly string[]
  peakLabel?: string
  stayLabel?: string
  value?: StayRange | null
  defaultValue?: StayRange | null
  onValueChange?: (value: StayRange | null) => void
  onMonthChange?: (month: string) => void
  title?: string | ((monthLabel: string) => string)
  headerActions?: ReactNode
  showNavigation?: boolean
}

const dateName = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

function fullDate(date: string) {
  return dateName.format(new Date(`${date}T00:00:00Z`))
}

const money = (value: number) => `$${value.toLocaleString("en-US")}`

function toCalendar(range: StayRange | null | undefined): CalendarValue | undefined {
  if (range === undefined) return undefined
  return range ? [range.start, range.end] : null
}

function fromCalendar(value: CalendarValue): StayRange | null {
  return Array.isArray(value) && value.length === 2 ? { start: value[0]!, end: value[1]! } : null
}

export function RateCalendar({
  month,
  rates,
  notes = {},
  unavailable = [],
  peak = [],
  peakLabel = "Regatta week",
  stayLabel = "Your stay",
  value,
  defaultValue,
  onValueChange,
  onMonthChange,
  title,
  headerActions,
  showNavigation = true,
  className,
  ...props
}: RateCalendarProps) {
  const [shown, setShown] = useState(month)
  useEffect(() => setShown(month), [month])
  const peakSet = new Set(peak)
  const firstPeak = [...peak].sort()[0]

  return (
    <Calendar
      mode="range"
      weekStartsOn={0}
      weekdayFormat="short"
      month={shown}
      onMonthChange={(next) => {
        setShown(next)
        onMonthChange?.(next)
      }}
      value={toCalendar(value)}
      defaultValue={toCalendar(defaultValue)}
      onValueChange={(next) => onValueChange?.(fromCalendar(next))}
      unavailable={[...unavailable]}
      className={cx("pp-rate-calendar", typeof className === "string" ? className : undefined)}
      {...props}
    >
      <div className="pp-rate-calendar-header">
        <CalendarHeading className="pp-rate-calendar-title">
          {(heading) => (typeof title === "function" ? title(heading.label) : (title ?? heading.label))}
        </CalendarHeading>
        <div className="pp-rate-calendar-tools">
          {headerActions}
          {showNavigation ? (
            <span className="pp-rate-calendar-nav">
              <CalendarPrevious className="pp-rate-calendar-step" aria-label="Previous month">
                <ChevronLeft aria-hidden="true" strokeWidth={1.75} />
              </CalendarPrevious>
              <CalendarNext className="pp-rate-calendar-step" aria-label="Next month">
                <ChevronRight aria-hidden="true" strokeWidth={1.75} />
              </CalendarNext>
            </span>
          ) : null}
        </div>
      </div>
      <CalendarGrid className="pp-rate-calendar-grid">
        <CalendarWeekdays>
          {(index) => <CalendarWeekday index={index} className="pp-rate-calendar-weekday" />}
        </CalendarWeekdays>
        <CalendarWeeks>
          {(cell) => {
            const rate = rates[cell.date]
            const note = notes[cell.date]
            const isPeak = peakSet.has(cell.date)
            const spoken = [fullDate(cell.date), note, rate !== undefined && !note ? money(rate) : undefined, isPeak ? peakLabel : undefined]
              .filter(Boolean)
              .join(", ")
            return (
              <CalendarDay
                value={cell.date}
                className="pp-rate-calendar-day"
                data-peak={isPeak ? "" : undefined}
                data-noted={note ? "" : undefined}
                aria-label={spoken}
              >
                {(day) =>
                  day.outside ? null : (
                    <span className="pp-rate-calendar-cell">
                      <span className="pp-rate-calendar-top">
                        <span className="pp-rate-calendar-date">{day.label}</span>
                        {day.selected && day.rangeStart ? (
                          <span className="pp-rate-calendar-chip" data-tone="stay">
                            {stayLabel}
                          </span>
                        ) : cell.date === firstPeak ? (
                          <span className="pp-rate-calendar-chip" data-tone="peak">
                            {peakLabel}
                          </span>
                        ) : null}
                      </span>
                      {note ? (
                        <span className="pp-rate-calendar-note">{note}</span>
                      ) : rate !== undefined ? (
                        <span className="pp-rate-calendar-price">
                          <span className="pp-rate-calendar-currency">$</span>
                          {rate.toLocaleString("en-US")}
                        </span>
                      ) : null}
                    </span>
                  )
                }
              </CalendarDay>
            )
          }}
        </CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  )
}
