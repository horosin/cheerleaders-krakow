"use client"

import * as React from "react"

import { Icon } from "@/components/icon"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type LogoCarouselProps = {
  id: "teams" | "sponsors"
  eyebrow: string
  title: string
  children: React.ReactNode
}

export function LogoCarousel({ id, eyebrow, title, children }: LogoCarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ x: number; left: number } | null>(null)
  const [canGoBack, setCanGoBack] = React.useState(false)
  const [canGoNext, setCanGoNext] = React.useState(false)
  const scrollable = canGoBack || canGoNext
  const teams = id === "teams"

  React.useEffect(() => {
    const row = containerRef.current
    if (!row) return
    const update = () => {
      setCanGoBack(row.scrollLeft > 1)
      setCanGoNext(row.scrollLeft + row.clientWidth < row.scrollWidth - 1)
    }
    const observer = new ResizeObserver(update)
    observer.observe(row)
    row.addEventListener("scroll", update)
    return () => {
      observer.disconnect()
      row.removeEventListener("scroll", update)
    }
  }, [])

  function scroll(direction: number) {
    const row = containerRef.current
    if (!row?.firstElementChild) return
    row.scrollBy({ left: direction * row.firstElementChild.clientWidth })
  }

  // Touch and trackpad scrolling stay native. Capture a mouse only after a drag starts.
  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current || !event.buttons) return
    const row = event.currentTarget
    const delta = event.clientX - drag.current.x
    if (!row.hasPointerCapture(event.pointerId)) {
      if (Math.abs(delta) < 5) return
      row.setPointerCapture(event.pointerId)
      row.dataset.dragging = ""
    }
    row.scrollLeft = drag.current.left - delta
  }

  function stopDrag(event: React.PointerEvent<HTMLDivElement>) {
    drag.current = null
    delete event.currentTarget.dataset.dragging
  }

  return (
    <section
      id={id}
      className={cn(
        "site-wrap flex flex-col gap-8 py-12 lg:py-16",
        teams && "lg:flex-row lg:items-center"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3",
          teams && "lg:w-44 lg:shrink-0 lg:flex-col lg:items-start xl:w-55"
        )}
      >
        <SectionHeading eyebrow={eyebrow} title={title} />
        {scrollable && (
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="outline"
              disabled={!canGoBack}
              onClick={() => scroll(-1)}
              aria-label={teams ? "Poprzedni zespół" : "Poprzedni sponsor"}
            >
              <Icon name="arrow_back" className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              disabled={!canGoNext}
              onClick={() => scroll(1)}
              aria-label={teams ? "Następny zespół" : "Następny sponsor"}
            >
              <Icon name="arrow_forward" className="size-5" />
            </Button>
          </div>
        )}
      </div>
      <div
        ref={containerRef}
        role="region"
        aria-label={title}
        tabIndex={scrollable ? 0 : undefined}
        onPointerDown={(event) => {
          if (scrollable && event.pointerType === "mouse" && event.button === 0) {
            drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft }
          }
        }}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onDragStart={(event) => event.preventDefault()}
        className={cn(
          "no-scrollbar relative grid min-w-0 flex-1 auto-cols-[50%] grid-flow-col snap-x snap-mandatory overflow-x-auto sm:auto-cols-[33.333%] md:auto-cols-[25%] lg:auto-cols-[20%]",
          teams && "divide-x",
          scrollable && "cursor-grab select-none motion-safe:scroll-smooth data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:scroll-auto"
        )}
      >
        {children}
      </div>
    </section>
  )
}
