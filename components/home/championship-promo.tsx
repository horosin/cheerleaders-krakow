import Image from "next/image"
import Link from "next/link"

import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { formatDateRange, type getChampionshipOverview } from "@/lib/content"
import { dateLocales, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Props = {
  event: NonNullable<ReturnType<typeof getChampionshipOverview>>
  lang: Locale
}

export function ChampionshipPromo({ event, lang }: Props) {
  return (
    <section
      id="zawody"
      aria-labelledby="icck-title"
      className={cn(
        "championship-promo site-wrap relative isolate mt-8 overflow-hidden rounded-xl lg:mt-10",
        !event.promoImage && "max-w-3xl"
      )}
    >
      {event.promoImage && (
        <div className="championship-photo relative -z-10 aspect-[5/3] max-md:-mb-6 md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[61%]">
          <Image src={event.promoImage} alt="" fill className="object-cover object-top md:object-bottom" />
        </div>
      )}
      {event.english && (
        <a
          className="text-link absolute top-2 right-5 text-sm sm:top-4 sm:right-7"
          href={event.english.href}
          lang="en"
          hrefLang="en"
        >
          {event.english.label}
          <Icon name={event.english.href.startsWith("/") ? "arrow_forward" : "arrow_outward"} className="size-4" />
        </a>
      )}
      <div className={cn(
        "@container px-5 pb-6 sm:px-8 sm:pb-8 md:py-10 lg:px-12",
        event.promoImage ? "md:w-3/5" : "pt-18"
      )}>
        <h2 id="icck-title">
          <Link
            href={event.href}
            className="block aspect-[3.4] w-full max-w-80 overflow-hidden hover:opacity-90 active:opacity-75"
          >
            {/* The official PNG includes clear space around the mark. */}
            <Image
              src="/uploads/logos/icck.png"
              alt={`${event.label} · ${event.title}`}
              width={1000}
              height={500}
              className="size-full scale-125 object-cover"
            />
          </Link>
        </h2>
        <p className="mt-6 text-3xl font-extrabold tracking-tight text-primary lg:text-4xl">
          {event.dateStart
            ? formatDateRange(event.dateStart, event.dateEnd, dateLocales[lang])
            : event.label}
        </p>
        {(event.location || event.address) && (
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            {event.location && <strong>{event.location}</strong>}
            {event.address && (
              <span className="text-sm text-pretty text-white/85 min-[360px]:text-[15px]">
                {event.address}
              </span>
            )}
          </p>
        )}
        <p className="mt-4 max-w-[30em] leading-relaxed text-pretty lg:text-lg">
          {event.promoText || event.title}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 lg:mt-7 @md:justify-start @md:gap-x-6">
          <Button asChild className="min-h-12 text-[15px] @max-md:w-full">
            <Link href={event.href}>
              {event.infoLabel}
              <Icon name={event.href.startsWith("/") ? "arrow_forward" : "arrow_outward"} />
            </Link>
          </Button>
          {[event.registration, event.media].map((link) => link && (
            <a key={link.href} className="text-link text-[15px]" href={link.href}>
              {link.label}
              <Icon name="arrow_outward" className="size-4" />
            </a>
          ))}
        </div>
      </div>
      <Image
        src="/uploads/championship/flowers.svg"
        width={95}
        height={21}
        alt=""
        className="absolute top-5 left-5 w-20 sm:top-7 sm:left-7 md:top-auto md:right-7 md:bottom-7 md:left-auto lg:w-28"
      />
    </section>
  )
}
