import { cn } from "@/lib/utils"

export function IntroRibbon() {
  return (
    <ClubRibbon
      side="right"
      className="-top-12 -right-4 w-24 sm:-top-16 sm:w-28 lg:-top-12 lg:-right-[4%] lg:w-[21%] lg:max-w-88"
    />
  )
}

/** Two tapered strokes echo the flourishes above the club lettering. */
export function ClubRibbon({
  side,
  className,
}: {
  side: "left" | "right"
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10", className)}
      viewBox="0 0 420 520"
    >
      {side === "left" ? (
        <>
          <path
            fill="var(--coral)"
            d="M-5 162C56 171 144 232 147 357C150 443 188 496 349 530H160C96 466 123 403 119 343C113 249 76 208-5 162Z"
          />
          <path
            fill="var(--rose-stripe)"
            d="M-11 60C143 139 135 289 109 355C88 409 104 482 206 535H-15C-54 420 59 377 67 283C74 196 48 131-11 60Z"
          />
          <path
            fill="var(--primary)"
            d="M-16 384C93 338 243 223 236 185C229 147 151 153 126 222C135 164 203 124 241 154C300 201 213 350-16 474Z"
          />
        </>
      ) : (
        <>
          <path
            fill="var(--coral)"
            d="M170-5C286 70 282 174 258 238C243 280 250 332 310 384C220 339 200 298 215 214C233 113 199 67 78-5Z"
          />
          <path
            fill="var(--rose-stripe)"
            d="M151-12C304 30 380 147 322 259C276 348 317 445 460 483V318C314 297 489 191 384 66C354 30 314 1 270-12Z"
          />
          <path
            fill="var(--primary)"
            d="M443 17C218 107 97 312 170 345C230 372 284 300 283 265C292 300 232 391 157 355C68 311 175 66 443-22Z"
          />
        </>
      )}
    </svg>
  )
}
