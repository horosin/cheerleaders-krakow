import { ribbonHeight, ribbonPath, ribbons, type RibbonSide } from "@/lib/ribbons"
import { cn } from "@/lib/utils"

export function IntroRibbon() {
  return (
    <ClubRibbon
      side="right"
      className="-top-12 -right-4 w-24 sm:-top-16 sm:w-28 lg:-top-12 lg:-right-[4%] lg:w-[21%] lg:max-w-88"
    />
  )
}

/** Three tapered strokes echo the flourishes above the club lettering. */
export function ClubRibbon({
  side,
  className,
}: {
  side: RibbonSide
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10", className)}
      viewBox={`0 0 420 ${ribbonHeight}`}
    >
      {ribbons[side].map(({ fill, outline }) => (
        <path key={fill} fill={fill} d={ribbonPath(outline)} />
      ))}
    </svg>
  )
}
