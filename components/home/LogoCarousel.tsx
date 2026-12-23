"use client"

import * as React from "react"

import { Icon } from "@/components/icon"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type LogoCarouselProps = {
  lang: Locale
  id: "teams" | "sponsors"
  eyebrow: string
  title: string
  children: React.ReactNode
}

export function LogoCarousel({ lang, id, eyebrow, title, children }: LogoCarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ x: number; left: number } | null>(null)
  const destination = React.useRef<number | null>(null)
  const [first, setFirst] = React.useState(0)
  const [visible, setVisible] = React.useState(0)
  const count = React.Children.count(children)
  const scrollable = visible > 0 && visible < count
  const teams = id === "teams"
  const previous = teams
    ? { pl: "Poprzedni zespół", en: "Previous team" }
    : { pl: "Poprzedni sponsor", en: "Previous sponsor" }
  const next = teams
    ? { pl: "Następny zespół", en: "Next team" }
    : { pl: "Następny sponsor", en: "Next sponsor" }
  const controlStyle = "aria-disabled:pointer-events-none aria-disabled:border-border aria-disabled:text-muted-foreground/60"

  React.useEffect(() => {
    const row = containerRef.current
    if (!row) return
    const update = () => {
      const width = row.firstElementChild?.getBoundingClientRect().width
      if (!width) return
      const columns = Math.round(row.clientWidth / width)
      const position = Math.round(row.scrollLeft / width)
      setVisible(columns)
      setFirst(Math.max(0, Math.min(position, count - columns)))
      if (destination.current === position) destination.current = null
    }
    const clearDestination = () => { destination.current = null }
    const observer = new ResizeObserver(() => {
      clearDestination()
      update()
    })
    observer.observe(row)
    row.addEventListener("scroll", update)
    row.addEventListener("scrollend", clearDestination)
    return () => {
      observer.disconnect()
      row.removeEventListener("scroll", update)
      row.removeEventListener("scrollend", clearDestination)
    }
  }, [count])

  function moveBy(steps: number) {
    const row = containerRef.current
    if (!row?.firstElementChild) return
    // Consecutive presses can arrive before the first smooth scroll has finished.
    const width = row.firstElementChild.getBoundingClientRect().width
    const from = destination.current ?? Math.round(row.scrollLeft / width)
    const next = Math.max(0, Math.min(from + steps, count - visible))
    const left = next * width
    // At an edge a no-op scroll won't fire scrollend. Don't keep a stale target.
    destination.current = Math.abs(left - row.scrollLeft) > 1 ? next : null
    row.scrollTo({ left })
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
        "site-wrap flex flex-col gap-6 py-10 lg:py-12 xl:gap-8",
        teams && "lg:flex-row lg:items-center"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 max-sm:min-h-17",
          teams && "lg:w-40 lg:shrink-0 lg:flex-col lg:items-start xl:w-55"
        )}
      >
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          className={cn(
            "max-[375px]:[&_h2]:text-[1.75rem]",
            teams && "lg:[&_h2]:text-[clamp(2rem,2.7vw,2.5rem)]"
          )}
        />
        {scrollable && (
          <div className="grid shrink-0 grid-cols-2 items-center gap-x-2 gap-y-1 sm:flex">
            <span role="status" className="col-span-2 text-center text-sm font-medium text-muted-foreground tabular-nums sm:mr-2">
              {first + 1}–{first + visible} {lang === "pl" ? "z" : "of"} {count}
            </span>
            <Button
              size="icon"
              variant="outline"
              className={controlStyle}
              aria-disabled={first === 0}
              aria-controls={`${id}-list`}
              onClick={first === 0 ? undefined : () => moveBy(-1)}
              aria-label={previous[lang]}
            >
              <Icon name="arrow_back" className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className={controlStyle}
              aria-disabled={first + visible === count}
              aria-controls={`${id}-list`}
              onClick={first + visible === count ? undefined : () => moveBy(1)}
              aria-label={next[lang]}
            >
              <Icon name="arrow_forward" className="size-5" />
            </Button>
          </div>
        )}
      </div>
      <div
        ref={containerRef}
        id={`${id}-list`}
        role="region"
        aria-label={title}
        tabIndex={scrollable ? 0 : undefined}
        onKeyDown={(event) => {
          if (!scrollable || event.target !== event.currentTarget) return
          if (event.altKey || event.ctrlKey || event.metaKey) return
          const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -count, End: count }
          if (!Object.hasOwn(steps, event.key)) return
          event.preventDefault()
          moveBy(steps[event.key])
        }}
        onWheel={() => { destination.current = null }}
        onPointerDown={(event) => {
          destination.current = null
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
          "no-scrollbar relative grid min-w-0 flex-1 auto-cols-[50%] grid-flow-col snap-x snap-mandatory overflow-x-auto rounded-lg sm:auto-cols-[33.333%] md:auto-cols-[25%] min-[56rem]:auto-cols-[20%]",
          teams ? "lg:divide-x" : "xl:auto-cols-[calc(100%/7)]",
          scrollable && "cursor-grab select-none motion-safe:scroll-smooth data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:scroll-auto"
        )}
      >
        {children}
      </div>
    </section>
  )
}
