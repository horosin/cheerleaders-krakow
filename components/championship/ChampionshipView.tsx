"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import type { ChampionshipPage, ChampionshipSection, NavItemChild } from "@/lib/content/types"
import { ChampionshipArchive } from "@/components/championship/ChampionshipArchive"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { IntroRibbon } from "@/components/club-ribbon"

type SectionView = ChampionshipSection & { bodyHtml: string }

type ChampionshipPageView = ChampionshipPage & {
  dateLabel: string
  richTextHtml?: string
}

type ChampionshipViewProps = {
  slug: string
  lang: "pl" | "en"
  page: ChampionshipPageView
  sections: SectionView[]
  currentEdition: { label: string; href: string; englishUrl?: string } | null
  archive: NavItemChild[]
}

function getYouTubeEmbedUrl(videoUrl?: string) {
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

    if (!videoId) return null
    return `https://www.youtube.com/embed/${videoId}`
  } catch {
    return null
  }
}

export function ChampionshipView({ slug, lang, page, sections, currentEdition, archive }: ChampionshipViewProps) {
  const pathname = usePathname()
  const [copiedAddressSection, setCopiedAddressSection] = React.useState<
    string | null
  >(null)
  const ctas = page.ctas ?? []
  const archiveLabel = lang === "pl" ? "Poprzednie edycje" : "Past editions"
  const activeYear = archive.find(({ href, englishUrl }) => href === pathname || englishUrl === pathname)?.label
  const moreLabel = lang === "pl" ? "Więcej" : "More"
  const videoLabel = lang === "pl" ? "Wideorelacja" : "Video report"
  const videoUnavailableLabel = currentEdition
    ? (lang === "pl" ? "W archiwum tej edycji nie ma nagrania." : "No video is available in this edition’s archive.")
    : (lang === "pl" ? "Wideorelacja będzie dostępna wkrótce." : "Video coverage will be available soon.")
  const currentHref = lang === "en" && currentEdition?.englishUrl
    ? currentEdition.englishUrl
    : currentEdition?.href
  const openOnYoutubeLabel =
    lang === "pl" ? "Otwórz na YouTube" : "Open on YouTube"
  const addressLabel = lang === "pl" ? "Adres" : "Address"
  const copyAddressLabel = lang === "pl" ? "Kopiuj adres" : "Copy address"
  const copiedLabel = lang === "pl" ? "Skopiowano" : "Copied"
  const videoSectionId = "video-report"
  const configuredVideoUrl = page.videoUrl
  const videoEmbedUrl = getYouTubeEmbedUrl(configuredVideoUrl)
  const showVideo = !!videoEmbedUrl || !currentEdition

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

  const copyAddress = React.useCallback(async (sectionId: string, text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const input = document.createElement("textarea")
        input.value = text
        document.body.appendChild(input)
        input.select()
        document.execCommand("copy")
        document.body.removeChild(input)
      }
      setCopiedAddressSection(sectionId)
      window.setTimeout(() => {
        setCopiedAddressSection((current) =>
          current === sectionId ? null : current
        )
      }, 1800)
    } catch {
      setCopiedAddressSection(null)
    }
  }, [])

  return (
    <div lang={lang}>
      <section className="relative isolate overflow-hidden bg-background-soft">
        <IntroRibbon />
        <div className="site-wrap section-pad flex flex-col items-center gap-6 text-center">
          <div
            className="inline-flex rounded-full border bg-white p-1"
            role="group"
            aria-label={lang === "pl" ? "Język" : "Language"}
          >
            {(["pl", "en"] as const).map((code) => (
              <Button
                key={code}
                asChild
                variant={code === lang ? "default" : "ghost"}
                className="px-5 uppercase"
              >
                <a
                  href={code === "en" ? `/${slug}/en/` : `/${slug}/`}
                  lang={code}
                  hrefLang={code}
                  aria-current={lang === code ? "page" : undefined}
                >
                  {code.toUpperCase()}
                </a>
              </Button>
            ))}
          </div>
          {page.eyebrow !== page.title && (
            <p className="eyebrow">{page.eyebrow}</p>
          )}
          <h1 className="page-title max-w-5xl lg:w-[74vw]">
            {page.title}
            <span className="mt-3 block text-2xl text-primary min-[360px]:text-[28px] sm:text-[0.85em]">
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
              <span className="flex items-center gap-2">
                <Icon name="location_on" className="size-5 text-primary" />
                {page.location}
              </span>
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

      <div className="site-wrap section-pad">
        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-32 flex flex-col gap-8">
              <nav
                className="flex flex-col gap-1"
                aria-label={lang === "pl" ? "Na tej stronie" : "On this page"}
              >
                <p className="eyebrow mb-2 px-4">
                  {lang === "pl" ? "Na tej stronie" : "On this page"}
                </p>
                {navigationSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold hover:bg-background-soft hover:text-primary"
                  >
                    <Icon name={section.icon ?? "arrow_forward"} className="size-5 text-primary" />
                    {section.navLabel}
                  </a>
                ))}
              </nav>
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

          <div className="flex min-w-0 flex-1 flex-col gap-14">
            <nav
              aria-label={lang === "pl" ? "Ścieżka nawigacji" : "Breadcrumb"}
              className="flex flex-wrap items-center gap-x-2 text-xs uppercase tracking-wider text-muted-foreground"
            >
              <Link className="flex min-h-11 items-center hover:text-primary" href="/">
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
                <h2 className="section-title mb-6">
                  {section.title}
                </h2>
                {section.bodyHtml && (
                  <div
                    className="prose"
                    dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                  />
                )}

                {section.cards && section.cards.length > 0 && (
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {section.cards.map((card) => {
                      const cardHref = card.file?.trim() || card.href?.trim()
                      if (!cardHref) return null
                      return (
                        <a
                          key={card.title}
                          href={cardHref}
                          className="flex flex-col gap-3 rounded-xl border p-6 hover:border-primary"
                        >
                          <div className="flex items-center gap-3 text-primary">
                            {card.icon && (
                              <Icon name={card.icon} className="size-8 text-primary" />
                            )}
                            <h3 className="text-xl leading-tight font-bold tracking-tight wrap-anywhere">
                              {card.title}
                            </h3>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {card.description}
                          </p>
                          {card.meta && (
                            <span className="mt-auto text-xs uppercase tracking-widest text-muted-foreground font-bold">
                              {card.meta}
                            </span>
                          )}
                        </a>
                      )
                    })}
                  </div>
                )}

                {section.mapEmbed && (
                  <div className="mt-10 flex flex-col gap-4">
                    {section.address && (
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 rounded-2xl border bg-white p-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                            {addressLabel}
                          </p>
                          <p className="text-sm md:text-base text-text-dark">
                            {section.address}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            section.address && copyAddress(section.id, section.address)
                          }
                          className="min-h-11 shrink-0 rounded-full bg-background-soft px-4 py-2 text-sm font-bold text-primary hover:bg-secondary"
                        >
                          {copiedAddressSection === section.id
                            ? copiedLabel
                            : copyAddressLabel}
                        </button>
                      </div>
                    )}
                    <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border">
                      <iframe
                        src={section.mapEmbed}
                        className="w-full h-full"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={lang === "pl" ? "Mapa dojazdu" : "Venue map"}
                      />
                    </div>
                  </div>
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
              {videoEmbedUrl ? (
                <div className="flex flex-col gap-4">
                  <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border">
                    <iframe
                      src={videoEmbedUrl}
                      className="w-full h-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      title={videoLabel}
                    />
                  </div>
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
                <h2 className="section-title mb-6">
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
