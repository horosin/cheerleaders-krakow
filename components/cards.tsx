import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import type { Locale } from "@/lib/i18n"
import { VideoPoster } from "@/components/video-player"
import { formatDateLong } from "@/lib/content/date"
import { imageSrcSet } from "@/lib/static-images.mjs"
import type { FundingGrant, NewsPost, Team } from "@/lib/content/types"
import { cn } from "@/lib/utils"

export function TeamCard({ name, coach, logo, icon, lang }: Team & { lang: Locale }) {
  return (
    <article className="flex snap-start flex-col items-center gap-3 px-2 text-center [overflow-wrap:anywhere] lg:max-xl:px-1">
      <h3 className="flex min-h-20 w-full items-center justify-center gap-2 text-2xl leading-none font-extrabold tracking-[-0.04em] text-balance xl:min-h-24 xl:text-[1.75rem]">
        {logo ? (
          <img
            src={logo}
            alt={name}
            draggable={false}
            className="h-20 w-full max-w-[min(85%,8rem)] object-contain xl:h-21"
          />
        ) : (
          <>
            {icon && <Icon name={icon} className="size-6 shrink-0 text-primary" />}
            <span className="max-w-[7ch]">{name}</span>
          </>
        )}
      </h3>
      <p className="text-sm font-medium text-balance max-[350px]:max-w-[12ch]">
        <span className="mb-0.5 block text-xs font-medium text-muted-foreground">{lang === "pl" ? "Trenerka" : "Coach"}</span>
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
          srcSet={imageSrcSet(logo, "sponsor")}
          alt={`${name} logo`}
          loading="lazy"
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

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <article className="news-entry flex flex-col gap-3">
      {post.heroImage && (
        <div className="news-photo mb-2 aspect-[3/2]">
          <img
            src={post.heroImage}
            srcSet={imageSrcSet(post.heroImage, "news")}
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 30vw, 90vw"
            alt=""
            loading="lazy"
          />
        </div>
      )}
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
        <time dateTime={post.date} className="font-bold text-primary">
          {formatDateLong(post.date, "pl-PL")}
        </time>
        {post.category && <span className="text-muted-foreground">{post.category}</span>}
      </div>
      <h3 className="flex items-start justify-between gap-3 text-[1.375rem] leading-tight font-bold tracking-tight text-pretty xl:text-2xl">
        <Link href={`/news/${post.slug}/`}>{post.title}</Link>
        <Icon name="arrow_forward" className="mt-1 size-5 shrink-0 text-primary" />
      </h3>
      <p className="line-clamp-4 leading-relaxed text-pretty text-muted-foreground">{post.excerpt}</p>
    </article>
  )
}

export function VideoCard({
  title,
  date,
  dateLabel,
  category,
  thumbnail,
  youtubeId,
}: {
  title: string
  date: string
  dateLabel: string
  category: string
  thumbnail: string
  youtubeId: string
}) {
  return (
    <article>
      <a
        href={`https://www.youtube.com/watch?v=${youtubeId}`}
        target="_blank"
        rel="noreferrer"
        className="group block rounded-xl"
      >
        <VideoPoster src={thumbnail} />
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted-foreground">
          <time dateTime={date} className="font-bold text-primary">{dateLabel}</time>
          {category && <span>{category}</span>}
        </div>
        <h2 className="mt-2 flex items-start justify-between gap-3 text-2xl leading-tight font-bold tracking-tight text-pretty group-hover:text-primary">
          {title}
          <span className="sr-only"> (YouTube)</span>
          <Icon name="arrow_outward" className="mt-1 size-5 shrink-0 text-primary" />
        </h2>
      </a>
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
  compact = false,
}: FundingGrant & { compact?: boolean }) {
  const Heading = compact ? "h3" : "h2"
  return (
    <article className={cn(
      "grid content-start gap-4",
      compact ? "border-t border-input pt-5 md:row-span-4 md:grid-rows-subgrid" : "gap-x-10 py-8 md:grid-cols-[1fr_auto] md:py-12"
    )}>
      <div className="grid grid-cols-[auto_1fr_auto] items-start gap-2 text-sm font-semibold text-muted-foreground">
        <Icon name={icon} className="size-5" style={{ color: accentColor }} />
        <span>{organization}</span>
        <span className="tabular-nums">{period}</span>
      </div>
      <Heading className={cn(
        "text-xl leading-tight font-bold tracking-tight text-pretty",
        !compact && "md:col-start-1 md:text-3xl"
      )}>
        {title}
      </Heading>
      {supportAmount && (
        <p className={cn(
          "font-medium text-muted-foreground",
          compact
            ? "flex flex-wrap items-baseline gap-x-2 text-sm"
            : "text-xs md:col-start-2 md:row-span-3 md:row-start-1 md:min-w-48 md:text-right"
        )}>
          Kwota wsparcia{" "}
          <span className={cn(
            "font-bold whitespace-nowrap text-primary tabular-nums",
            !compact && "mt-0.5 block text-lg"
          )}>{supportAmount}</span>
        </p>
      )}
      <div className={compact ? "text-sm md:row-start-4" : "md:col-start-1"}>
        <p className="leading-relaxed text-pretty text-muted-foreground">{summary}</p>
        {reportUrl && (
          <Button asChild className="mt-4">
            <a href={reportUrl}>
              <Icon name="download" />
              Pobierz sprawozdanie
            </a>
          </Button>
        )}
      </div>
    </article>
  )
}
