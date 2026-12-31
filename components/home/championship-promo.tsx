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
      className="championship-promo relative isolate"
    >
      {event.promoImage && (
        <div className="championship-photo relative -z-10 aspect-[5/3] max-md:-mb-4 md:absolute md:right-0 md:bottom-0 md:h-full md:max-h-[56vw] md:w-3/5 md:max-w-[100rem]">
          <Image src={event.promoImage} alt="" fill className="object-cover object-top-right" />
        </div>
      )}
      <div className="site-wrap absolute inset-x-0 top-1 flex min-h-11 items-center gap-5 md:top-2 md:justify-end">
        <Image
          src="/uploads/championship/flowers.svg"
          width={95}
          height={21}
          alt=""
          className="w-20 md:w-24"
        />
        {event.english && (
          <a
            className="text-link text-sm"
            href={event.english.href}
            lang="en"
            hrefLang="en"
          >
            {event.english.label}
            <Icon name={event.english.href.startsWith("/") ? "arrow_forward" : "arrow_outward"} className="size-4" />
          </a>
        )}
      </div>
      <div className="site-wrap">
        <div className={cn(
          "@container pb-8 md:grid md:content-center md:py-10 lg:py-14",
          event.promoImage ? "md:min-h-[min(36vw,36rem)] md:w-[52%]" : "max-w-3xl pt-18"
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
          <p className="mt-6 text-3xl font-extrabold tracking-tight lg:text-4xl">
            {event.dateStart
              ? formatDateRange(event.dateStart, event.dateEnd, dateLocales[lang])
              : event.label}
          </p>
          {(event.location || event.address) && (
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              {event.location && <strong>{event.location}</strong>}
              {event.address && (
                <span className="text-sm text-balance text-white/85 min-[360px]:text-[15px]">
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
            {[event.registration, event.shirts, event.media].map((link) => link && (
              <a key={link.href} className="text-link text-[15px]" href={link.href}>
                {link.label}
                <Icon name={link.href.startsWith("/") ? "arrow_forward" : "arrow_outward"} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
