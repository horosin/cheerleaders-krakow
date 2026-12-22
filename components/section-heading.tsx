import { IntroRibbon } from "@/components/club-ribbon"
import { cn } from "@/lib/utils"

type HeadingProps = {
  eyebrow?: string
  title: string
  description?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: HeadingProps & { className?: string }) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}

export function PageIntro({
  eyebrow,
  title,
  description,
  image,
  compact = false,
}: HeadingProps & { image?: string; compact?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-background-soft">
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover opacity-15"
        />
      ) : (
        <IntroRibbon />
      )}
      <div className={cn("site-wrap text-center", compact ? "py-12 lg:py-16" : "py-16 lg:py-20")}>
        {eyebrow && eyebrow !== title && (
          <p className={cn("eyebrow mb-4", image && "text-primary-hover")}>{eyebrow}</p>
        )}
        <h1
          className={cn(
            "page-title mx-auto lg:w-[74vw]",
            compact ? "max-w-4xl text-[clamp(2rem,4.25vw,3.5rem)] leading-[1.1]" : "max-w-5xl"
          )}
        >
          {title}
        </h1>
        {description && (
          <p
            className={cn(
              "mx-auto max-w-2xl leading-relaxed text-balance",
              !image && "text-muted-foreground",
              compact ? "mt-4 md:text-lg" : "mt-5 text-lg"
            )}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
