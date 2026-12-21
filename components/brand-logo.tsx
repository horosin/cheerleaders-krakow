import { cn } from "@/lib/utils"

const LOGO_SRC = "/brand/cheerleaders-krakow-logo.svg"

type BrandLogoProps = {
  className?: string
  /** Ink colour of the logo (any CSS colour). */
  ink?: string
  label?: string
}

/**
 * Original Cheerleaders Kraków wordmark (vector, from the official logo sheet).
 * Rendered as a CSS mask so it can be inked in any brand colour.
 * Aspect ratio of the artwork: 771 / 435.
 */
export function BrandLogo({
  className,
  ink = "var(--ink)",
  label = "Cheerleaders Kraków",
}: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn("brand-logo relative block aspect-[771/435]", className)}
    >
      <span
        aria-hidden
        className="brand-logo-layer"
        style={{
          backgroundColor: ink,
          maskImage: `url(${LOGO_SRC})`,
          WebkitMaskImage: `url(${LOGO_SRC})`,
        }}
      />
    </span>
  )
}
