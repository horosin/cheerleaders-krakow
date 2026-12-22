import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import type { Locale } from "@/lib/i18n"
import type { Team } from "@/lib/content/types"

export function TeamCard({ name, coach, logo, icon, lang }: Team & { lang: Locale }) {
  return (
    <article className="flex snap-start flex-col items-center gap-3 px-2 text-center [overflow-wrap:anywhere] lg:max-xl:px-1">
      <h3 className="flex min-h-20 w-full items-center justify-center gap-2 text-2xl leading-none font-extrabold tracking-[-0.04em] text-balance xl:min-h-24 xl:text-[1.75rem]">
        {logo ? (
          <img
            src={logo}
            alt={name}
            draggable={false}
            className="h-20 w-full max-w-32 object-contain xl:h-24 xl:max-w-36"
          />
        ) : (
          <>
            {icon && <Icon name={icon} className="size-6 shrink-0 text-primary" />}
            <span className="max-w-[7ch]">{name}</span>
          </>
        )}
      </h3>
      <p className="text-sm font-medium text-balance max-[350px]:max-w-[12ch]">
        <span className="mb-0.5 block text-xs font-medium text-muted-foreground">{lang === "pl" ? "Trener" : "Coach"}</span>
        {coach}
      </p>
    </article>
  )
}

export function SponsorCard({
  lang,
  name,
  logo,
  href,
}: {
  lang: Locale
  name: string
  logo?: string
  href?: string
}) {
  const content = (
    <div className="flex min-h-24 items-center justify-center px-2 lg:px-4">
      {logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          draggable={false}
          className="h-24 w-full object-contain"
        />
      ) : (
        <span className="text-center font-bold [overflow-wrap:anywhere]">{name}</span>
      )}
    </div>
  )

  if (!href) {
    return <div className="snap-start shrink-0">{content}</div>
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={lang === "pl"
        ? `Otwórz stronę sponsora ${name} w nowej karcie`
        : `Open ${name} in a new tab`}
      className="block snap-start rounded-lg hover:bg-background-soft focus-visible:-outline-offset-4 active:opacity-80"
    >
      {content}
    </a>
  )
}

export function NewsCard({
  title,
  excerpt,
  date,
  category,
  href,
}: {
  title: string
  excerpt: string
  date: string
  category?: string
  href: string
}) {
  return (
    <article className="news-entry flex flex-col rounded-xl bg-card p-5 sm:p-6 xl:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="font-bold text-primary tabular-nums">{date}</span>
        {category && <span className="text-muted-foreground">{category}</span>}
      </div>
      <h3 className="mb-3 text-[1.375rem] leading-tight font-bold tracking-tight text-pretty xl:text-2xl">
        <Link href={href}>{title}</Link>
      </h3>
      <p className="mb-4 line-clamp-3 leading-relaxed text-pretty text-muted-foreground sm:line-clamp-4">
        {excerpt}
      </p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary" aria-hidden="true">
        Czytaj więcej
        <Icon name="arrow_forward" className="size-4" />
      </span>
    </article>
  )
}

export function VideoCard({
  title,
  date,
  category,
  thumbnail,
  youtubeId,
}: {
  title: string
  date: string
  category: string
  thumbnail: string
  youtubeId: string
}) {
  return (
    <article className="group cursor-pointer flex flex-col gap-6">
      <a
        href={`https://www.youtube.com/watch?v=${youtubeId}`}
        target="_blank"
        rel="noreferrer"
        className="relative aspect-video overflow-hidden rounded-xl bg-muted"
      >
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition-transform motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary group-hover:bg-primary-hover">
            <Icon name="play_arrow" className="size-8 text-white" />
          </div>
        </div>
      </a>
      <div className="flex flex-col gap-3 px-1">
        <div className="flex items-center gap-4 text-xs font-bold tracking-[0.15em] text-muted-foreground uppercase">
          <span className="text-primary">{date}</span>
          {category && (
            <>
              <span className="w-1 h-1 rounded-full bg-input" />
              <span>{category}</span>
            </>
          )}
        </div>
        <h2 className="text-2xl font-bold tracking-tight group-hover:text-primary">
          {title}
        </h2>
      </div>
    </article>
  )
}

export function FundingCard({
  organization,
  period,
  title,
  summary,
  reportUrl,
  supportAmount,
  accentColor,
  icon,
}: {
  organization: string
  period: string
  title: string
  summary: string
  reportUrl?: string
  supportAmount?: string
  accentColor: string
  icon: string
}) {
  return (
    <div className="mb-8 rounded-xl bg-background-soft p-6 last:mb-0 md:p-10">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
        <div className="hidden size-44 shrink-0 items-center justify-center rounded-xl bg-white p-5 md:flex">
          <div className="text-center">
            <Icon
              name={icon}
              className="mx-auto mb-2 size-12"
              style={{ color: accentColor }}
              strokeWidth={1.5}
            />
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {organization}
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <span className="eyebrow">
              {organization}
            </span>
            <span className="text-sm whitespace-nowrap text-muted-foreground">
              Realizacja: {period}
            </span>
          </div>
          <h2 className="mb-4 text-2xl leading-tight font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
          {supportAmount && (
            <div className="mb-5 inline-flex flex-col rounded-lg bg-white px-4 py-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Kwota wsparcia
              </span>
              <span className="text-lg font-bold text-primary">
                {supportAmount}
              </span>
            </div>
          )}
          <p className="leading-relaxed text-muted-foreground">{summary}</p>
          {reportUrl && (
            <Button asChild className="mt-6">
              <a href={reportUrl}>
                <Icon name="download" className="size-4" />
                Pobierz sprawozdanie
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
