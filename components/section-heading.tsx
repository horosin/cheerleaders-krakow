import { IntroRibbon } from "@/components/club-ribbon"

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
}: HeadingProps & { image?: string }) {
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
      <div className="site-wrap py-16 text-center lg:py-20">
        {eyebrow && eyebrow !== title && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="page-title mx-auto max-w-5xl lg:w-[74vw]">{title}</h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-balance text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
