import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import type { Team } from "@/lib/content/types"

export function TeamCard({ name, coach, logo, icon }: Team) {
  return (
    <article className="flex snap-start flex-col items-center justify-center gap-4 px-2 text-center">
      <h3 className="flex h-24 w-full items-center justify-center gap-2 text-xl leading-none font-extrabold tracking-tight text-balance xl:text-2xl">
        {logo ? (
          <img
            src={logo}
            alt={name}
            draggable={false}
            className="h-full w-full max-w-36 object-contain"
          />
        ) : (
          <>
            {icon && <Icon name={icon} className="size-6 shrink-0 text-primary" />}
            {name}
          </>
        )}
      </h3>
      <p className="text-[13px] text-muted-foreground xl:text-sm">
        <span className="block text-xs">Trener</span>
        {coach}
      </p>
    </article>
  )
}

export function SponsorCard({
  name,
  logo,
  href,
}: {
  name: string
  logo?: string
  href?: string
}) {
  const content = (
    <div className="flex h-24 items-center justify-center px-4">
      {logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="text-center font-bold">{name}</span>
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
      aria-label={`Otwórz stronę sponsora ${name} w nowej karcie`}
      className="block snap-start focus-visible:-outline-offset-4"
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
    <article className="group relative flex flex-col rounded-xl bg-white p-6 lg:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
        {category && <span className="font-bold text-primary">{category}</span>}
        <span className="text-muted-foreground">{date}</span>
      </div>
      <h3 className="mb-4 text-2xl leading-tight font-bold tracking-tight group-hover:text-primary">
        {title}
      </h3>
      <p className="mb-5 line-clamp-4 leading-relaxed text-muted-foreground">{excerpt}</p>
      <Link
        href={href}
        className="text-link mt-auto text-sm after:absolute after:inset-0"
      >
        Czytaj więcej<span className="sr-only"> w artykule „{title}”</span>
        <Icon name="arrow_forward" className="size-4" />
      </Link>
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
          <span className="w-1 h-1 rounded-full bg-input" />
          <span>{category}</span>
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
