"use client"

import {
  Pagination as SdkPagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/react/pagination"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cx } from "../../lib/cx"

export interface PaginationProps {
  pageCount: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  "aria-label": string
  siblings?: number
  className?: string
}

export function Pagination({ pageCount, page, defaultPage, onPageChange, siblings, className, ...props }: PaginationProps) {
  return (
    <SdkPagination
      aria-label={props["aria-label"]}
      pageCount={pageCount}
      page={page}
      defaultPage={defaultPage}
      onPageChange={(next) => onPageChange?.(next)}
      siblings={siblings}
      className={cx("pp-pagination", className)}
    >
      <PaginationList className="pp-pagination-list">
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious className="pp-pagination-step">
                <ChevronLeft aria-hidden="true" strokeWidth={1.75} />
                <span>Previous</span>
              </PaginationPrevious>
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? (
                  <PaginationLink className="pp-pagination-link" page={item} />
                ) : (
                  <PaginationEllipsis className="pp-pagination-ellipsis" />
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext className="pp-pagination-step">
                <span>Next</span>
                <ChevronRight aria-hidden="true" strokeWidth={1.75} />
              </PaginationNext>
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </SdkPagination>
  )
}
