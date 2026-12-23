"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import type { ChampionshipPage, ChampionshipSection, NavItemChild } from "@/lib/content/types"
import { routes, type Locale } from "@/lib/i18n"
import { ChampionshipArchive } from "@/components/championship/ChampionshipArchive"
import { IntroRibbon } from "@/components/club-ribbon"
import { Venue } from "@/components/championship/venue"
import { Icon } from "@/components/icon"
import { VideoPlayer } from "@/components/video-player"
import { Button } from "@/components/ui/button"

type SectionView = ChampionshipSection & { bodyHtml: string }

type ChampionshipPageView = ChampionshipPage & {
  dateLabel: string
  richTextTitle?: string
  richTextHtml?: string
}

type ChampionshipViewProps = {
  lang: Locale
  page: ChampionshipPageView
  sections: SectionView[]
  currentEdition: NavItemChild | null
  archive: NavItemChild[]
}

function getYouTubeId(videoUrl?: string) {
  if (!videoUrl?.trim()) return null

  try {
    const parsed = new URL(videoUrl.trim())
    const hostname = parsed.hostname.replace(/^www\./, "")
    let videoId = ""

    if (hostname === "youtu.be") {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? ""
    } else if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") ?? ""
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/")
      ) {
        videoId = parsed.pathname.split("/")[2] ?? ""
      }
    }

    return videoId || null
  } catch {
    return null
  }
}

export function ChampionshipView({ lang, page, sections, currentEdition, archive }: ChampionshipViewProps) {
  const pathname = usePathname()
  const ctas = page.ctas ?? []
  const contentsLabel = lang === "pl" ? "Na tej stronie" : "On this page"
  const archiveLabel = lang === "pl" ? "Poprzednie edycje" : "Past editions"
  const activeYear = archive.find(({ href }) => href === pathname)?.label
  const moreLabel = page.richTextTitle ?? (lang === "pl" ? "Więcej" : "More")
  const videoLabel = lang === "pl" ? "Wideorelacja" : "Video report"
  const videoUnavailableLabel = currentEdition
    ? (lang === "pl" ? "W archiwum tej edycji nie ma nagrania." : "No video is available in this edition’s archive.")
    : (lang === "pl" ? "Wideorelacja będzie dostępna wkrótce." : "Video coverage will be available soon.")
  const currentHref = currentEdition?.href
  const openOnYoutubeLabel =
    lang === "pl" ? "Otwórz na YouTube" : "Open on YouTube"
  const videoSectionId = "video-report"
  const configuredVideoUrl = page.videoUrl
  const youtubeId = getYouTubeId(configuredVideoUrl)
  const showVideo = !!youtubeId || !currentEdition

  const navigationSections = [
    ...sections.map((section) => ({
      id: section.id,
      navLabel: section.navLabel ?? section.title,
      icon: section.icon,
    })),
    ...(showVideo ? [{ id: videoSectionId, navLabel: videoLabel, icon: "play_circle" }] : []),
    ...(page.richTextHtml
      ? [{ id: "more", navLabel: moreLabel, icon: "notes" }]
      : []),
    ...(archive.length ? [{ id: "archiwum-zawodow", navLabel: archiveLabel, icon: "folder_zip" }] : []),
  ]

  const contents = (
    <nav className="flex flex-col gap-1" aria-label={contentsLabel}>
      {navigationSections.map(section => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold hover:bg-background-soft hover:text-primary"
          onClick={event => {
            const menu = event.currentTarget.closest("details")
            if (menu) menu.open = false
          }}
        >
          <Icon name={section.icon ?? "arrow_forward"} className="size-5 shrink-0 text-primary" />
          {section.navLabel}
        </a>
      ))}
    </nav>
  )

  return (
    <div lang={lang}>
      <section className="ribbon-panel">
        <IntroRibbon />
        <div className="site-wrap section-pad flex flex-col items-center gap-6 text-center">
          {page.eyebrow !== page.title && (
            <p className="eyebrow">{page.eyebrow}</p>
          )}
          <h1 className="page-title md:max-w-[76%]">
            {page.title}
            <span className="mt-4 block text-xl font-bold tracking-tight text-primary min-[360px]:text-2xl sm:text-[clamp(1.625rem,3vw,2.25rem)]">
              {page.subtitle}
            </span>
          </h1>
          {!currentEdition && (
            <div className="flex flex-wrap items-center justify-center gap-4 font-medium sm:gap-8">
              {page.dateLabel && (
                <span className="flex items-center gap-2">
                  <Icon name="calendar_month" className="size-5 text-primary" />
                  {page.dateLabel}
                </span>
              )}
              {page.location && (
                <span className="flex items-center gap-2">
                  <Icon name="location_on" className="size-5 text-primary" />
                  {page.location}
                </span>
              )}
            </div>
          )}
          {(currentEdition || ctas.length > 0) && (
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              {currentEdition && currentHref && (
                <Button asChild size="lg">
                  <a href={currentHref}>
                    {lang === "pl" ? `Zawody ${currentEdition.label}` : `${currentEdition.label} event details`}
                    <Icon name={currentHref.startsWith("/") ? "arrow_forward" : "arrow_outward"} className="size-5" />
                  </a>
                </Button>
              )}
              {ctas.map((cta) => (
                <Button
                  key={cta.label}
                  asChild
                  size="lg"
                  variant={cta.variant === "primary" ? "default" : "outline"}
                >
                  <a href={cta.href}>
                    {cta.label}
                    <Icon
                      name={cta.href.startsWith("https://") ? "arrow_outward" : "arrow_forward"}
                      className="size-5"
                    />
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="site-wrap pb-16 lg:pt-14">
        <details className="group border-b py-3 lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-bold [&::-webkit-details-marker]:hidden">
            {contentsLabel}
            <Icon name="expand_more" className="size-5 text-primary transition-transform group-open:rotate-180" />
          </summary>
          {contents}
        </details>
        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-32 flex flex-col gap-8">
              <div>
                <p className="eyebrow mb-2 px-4">{contentsLabel}</p>
                {contents}
              </div>
              {page.sidebarHelp && (
                <div className="rounded-xl bg-background-soft p-7">
                  <p className="mb-2 text-xl font-bold tracking-tight">
                    {page.sidebarHelp.title}
                  </p>
                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                    {page.sidebarHelp.description}
                  </p>
                  <Button asChild>
                    <a href={page.sidebarHelp.ctaHref}>
                      {page.sidebarHelp.ctaLabel}
                      <Icon name="arrow_outward" className="size-4" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col gap-10 pt-5 lg:gap-14 lg:pt-0">
            <nav
              aria-label={lang === "pl" ? "Ścieżka nawigacji" : "Breadcrumb"}
              className="-mb-6 flex flex-wrap items-center gap-x-2 text-xs uppercase tracking-wider text-muted-foreground"
            >
              <Link className="flex min-h-11 items-center hover:text-primary" href={routes.home[lang]}>
                {lang === "pl" ? "Strona główna" : "Home"}
              </Link>
              <Icon name="arrow_forward" className="size-3 text-muted-foreground" />
              {activeYear && (
                <>
                  <a className="flex min-h-11 items-center hover:text-primary" href="#archiwum-zawodow">
                    {lang === "pl" ? "Archiwum" : archiveLabel}
                  </a>
                  <Icon name="arrow_forward" className="size-3 text-muted-foreground" />
                </>
              )}
              <span aria-current="page" className="font-bold text-primary">
                {activeYear ?? page.title}
              </span>
            </nav>

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32"
              >
                <h2 className="section-title mb-5 lg:text-[2.5rem]">
                  {section.title}
                </h2>
                {section.bodyHtml && (
                  <div
                    className="prose"
                    dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                  />
                )}

                {section.cards && section.cards.length > 0 && (
                  <div className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-5">
                    {section.cards.map((card) => {
                      const cardHref = card.file?.trim() || card.href?.trim()
                      if (!cardHref) return null
                      return (
                        <a
                          key={card.title}
                          href={cardHref}
                          className="group flex flex-col gap-3 rounded-xl border p-5 transition-colors hover:border-primary hover:bg-background-soft focus-visible:bg-background-soft xl:p-6"
                        >
                          <div className="flex items-start gap-3">
                            {card.icon && (
                              <Icon name={card.icon} className="size-6 shrink-0 text-primary" />
                            )}
                            <h3 className="text-xl leading-tight font-bold tracking-tight text-pretty wrap-anywhere group-hover:text-primary">
                              {card.title}
                            </h3>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {card.description}
                          </p>
                          <span className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs font-bold tracking-wider text-primary uppercase">
                            {card.meta}
                            <Icon name={cardHref.startsWith("/") ? "download" : "arrow_outward"} className="ml-auto size-4" />
                          </span>
                        </a>
                      )
                    })}
                  </div>
                )}

                {(section.address || section.mapEmbed) && (
                  <Venue lang={lang} address={section.address} mapEmbed={section.mapEmbed} />
                )}

                {section.image && (
                  <div className="mt-10 rounded-xl overflow-hidden border">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full object-cover"
                    />
                  </div>
                )}
              </section>
            ))}

            <section id={videoSectionId} className={showVideo ? "scroll-mt-32" : "hidden scroll-mt-32 target:block"}>
              <h2 className="section-title mb-6">
                {videoLabel}
              </h2>
              {youtubeId ? (
                <div className="flex flex-col gap-4">
                  <VideoPlayer lang={lang} youtubeId={youtubeId} title={videoLabel} />
                  <a
                    href={configuredVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link w-fit"
                  >
                    {openOnYoutubeLabel}
                    <Icon name="arrow_outward" className="size-4" />
                  </a>
                </div>
              ) : (
                <div className="rounded-xl border bg-white p-6">
                  <p className="text-base text-text-dark">{videoUnavailableLabel}</p>
                </div>
              )}
            </section>

            {page.richTextHtml && (
              <section id="more" className="scroll-mt-32">
                <h2 className="section-title mb-5 lg:text-[2.5rem]">
                  {moreLabel}
                </h2>
                <div
                  className="prose"
                  dangerouslySetInnerHTML={{
                    __html: page.richTextHtml,
                  }}
                />
              </section>
            )}
            {archive.length > 0 && (
              <nav id="archiwum-zawodow" aria-label={archiveLabel} className="border-t pt-8 text-center">
                <ChampionshipArchive editions={archive} pathname={pathname} language={lang} />
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
