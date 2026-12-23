import { IntroRibbon } from "@/components/club-ribbon"
import { cn } from "@/lib/utils"

type HeadingProps = {
  eyebrow?: string
  title: string
  description?: React.ReactNode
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
  imageSrcSet,
  imageAlt,
  compact = false,
}: HeadingProps & { image?: string; imageSrcSet?: string; imageAlt?: string; compact?: boolean }) {
  return (
    <section className="ribbon-panel">
      {!image && <IntroRibbon />}
      <div className={cn(
        "site-wrap flex flex-col items-center text-center",
        compact ? "py-12 lg:py-16" : "py-14 lg:py-20",
        image && "gap-8 md:flex-row md:justify-between md:gap-12 md:text-left"
      )}>
        <div className={cn(!image && "md:max-w-[76%]")}>
          {eyebrow && eyebrow !== title && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className={cn(
            "page-title",
            compact && "text-[clamp(2rem,4.25vw,3.5rem)] leading-[1.1]"
          )}>
            {title}
          </h1>
          {description && (
            <p className={cn(
              "max-w-2xl leading-relaxed text-balance text-muted-foreground",
              !image && "mx-auto",
              compact ? "mt-4 md:text-lg" : "mt-5 text-lg"
            )}>
              {description}
            </p>
          )}
        </div>
        {image && (
          <img
            src={image}
            srcSet={imageSrcSet}
            sizes="(min-width: 1280px) 480px, (min-width: 768px) 36vw, 86vw"
            fetchPriority="high"
            alt={imageAlt ?? ""}
            className="aspect-[3/2] w-full shrink-0 rounded-xl object-cover object-[50%_39%] md:w-2/5"
          />
        )}
      </div>
    </section>
  )
}
