import Link from "next/link"

import { routes, type Locale } from "@/lib/i18n"
import { imageSrcSet } from "@/lib/static-images.mjs"
import { pageMetadata } from "@/lib/site-url"
import { ChampionshipArchive } from "@/components/championship/ChampionshipArchive"
import { ClubRibbon } from "@/components/club-ribbon"
import { SectionHeading } from "@/components/section-heading"
import { ClubData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import { VideoPlayer } from "@/components/video-player"
import { FundingCard, NewsCard, SponsorCard, TeamCard } from "@/components/cards"
import { ChampionshipPromo } from "@/components/home/championship-promo"
import { Training } from "@/components/home/training"
import { LogoCarousel } from "@/components/home/LogoCarousel"
import {
  getAllNewsPosts,
  getChampionshipOverview,
  getFundingIndex,
  getHomePage,
  getSiteConfig,
  getVideosIndex,
} from "@/lib/content"

export function getHomeMetadata(lang: Locale) {
  const { hero, teamsSection } = getHomePage(lang)
  return pageMetadata({
    lang,
    path: routes.home,
    title: hero.metaTitle?.trim() || teamsSection.title,
    description: hero.metaDescription?.trim() || hero.subtitle,
  })
}

export function HomePage({ lang }: { lang: Locale }) {
  const home = getHomePage(lang)
  const site = getSiteConfig(lang)
  const event = getChampionshipOverview(lang)
  const newsPosts = lang === "pl" ? getAllNewsPosts().slice(0, 3) : []
  const funding = lang === "pl" ? getFundingIndex().entries.slice(0, 3) : []
  const film = getVideosIndex(lang).videos.find(video => video.youtubeId === home.youtubeId)

  const titleParts = home.hero.title.split(" ")
  const highlight = titleParts.pop() ?? ""
  const prefix = titleParts.join(" ")

  return (
    <main>
      <ClubData site={site} teams={home.teams} />
      <section className="ribbon-panel club-hero">
        <ClubRibbon
          side="left"
          className="-bottom-20 -left-[4%] w-[min(49vw,11.5rem)] md:-bottom-[6%] md:-left-[6%] md:w-[min(35vw,34rem)] lg:-left-[2%]"
        />
        <ClubRibbon
          side="right"
          className="-top-24 -right-[3%] w-[min(49vw,11.5rem)] md:-top-[10%] md:-right-[7%] md:w-[min(35vw,34rem)] lg:-right-[5%]"
        />
        <div className="site-wrap text-center">
          <h1 className="display-title">
            {prefix}{" "}
            <span className="block text-primary italic">{highlight}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-snug text-balance sm:mt-7 sm:text-xl md:max-lg:max-w-sm lg:text-[21px]">
            {home.hero.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-4">
            <Button asChild size="lg" className="max-[360px]:w-48 max-sm:px-3 max-sm:text-sm">
              <Link href={home.hero.primaryCta.href}>
                {home.hero.primaryCta.label}
                <Icon name="arrow_forward" className="size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="max-[360px]:w-48 max-sm:px-3 max-sm:text-sm">
              <Link href={home.hero.secondaryCta.href}>
                {home.hero.secondaryCta.label}
                <Icon name="arrow_downward" className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <LogoCarousel
        lang={lang}
        id="teams"
        eyebrow={home.teamsSection.eyebrow}
        title={home.teamsSection.title}
      >
        {home.teams.map((item) => (
          <TeamCard lang={lang} key={item.name} {...item} />
        ))}
      </LogoCarousel>

      {event && <ChampionshipPromo event={event} lang={lang} />}

      <section className="section-pad">
        {lang === "pl" ? (
          <div className="site-wrap">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-3 lg:mb-8">
              <SectionHeading {...home.clubSection} />
              <Link className="text-link max-sm:text-sm" href={home.clubSection.ctaHref}>
                {home.clubSection.ctaLabel}
                <Icon name="arrow_forward" className="size-4" />
              </Link>
            </div>
            <div className="grid gap-x-6 gap-y-8 md:grid-cols-3 xl:gap-8">
              {newsPosts.map(post => <NewsCard key={post.slug} post={post} />)}
            </div>
          </div>
        ) : (
          <div className="site-wrap grid items-center gap-8 md:grid-cols-2 lg:gap-16">
            {home.clubSection.image && (
              <img
                className="aspect-4/3 w-full rounded-xl object-cover object-[50%_39%]"
                src={home.clubSection.image}
                srcSet={imageSrcSet(home.clubSection.image, "club")}
                sizes="(min-width: 1280px) 568px, (min-width: 768px) 44vw, 90vw"
                alt={home.clubSection.imageAlt ?? ""}
                loading="lazy"
              />
            )}
            <div>
              <SectionHeading {...home.clubSection} />
              <Link className="text-link mt-4" href={home.clubSection.ctaHref} hrefLang="pl">
                {home.clubSection.ctaLabel}
                <Icon name="arrow_forward" className="size-4" />
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="section-pad bg-background-soft">
        <div className="site-wrap grid items-center gap-6 lg:grid-cols-[5fr_7fr] lg:gap-x-16">
          <div>
            <SectionHeading {...home.videoHighlight} />
            <Link className="text-link mt-4" href={home.videoHighlight.ctaHref}>
              {home.videoHighlight.ctaLabel}
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <VideoPlayer
              lang={lang}
              title={film?.title ?? home.videoHighlight.title}
              youtubeId={home.youtubeId}
              poster={film?.thumbnail}
            />
          </div>
          {!!event?.archive.length && (
            <nav
              id="archiwum-zawodow"
              aria-label={lang === "pl" ? "Archiwum zawodów" : "Championship archive"}
              className="w-full max-w-sm border-t pt-5"
            >
              <ChampionshipArchive language={lang} editions={event.archive} />
            </nav>
          )}
        </div>
      </section>

      <Training lang={lang} signup={home.ctaBand} contact={site.contact} />

      <LogoCarousel
        lang={lang}
        id="sponsors"
        eyebrow={home.sponsorsSection.eyebrow}
        title={home.sponsorsSection.title}
      >
        {home.sponsors.map((item) => (
          <SponsorCard lang={lang} key={item.name} {...item} />
        ))}
      </LogoCarousel>

      <section className="section-pad bg-background-soft">
        <div className="site-wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading {...home.fundingSummarySection} />
            <Link className="text-link" href={home.fundingSummarySection.ctaHref} hrefLang="pl">
              {home.fundingSummarySection.ctaLabel}
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-8 empty:hidden md:grid-cols-3">
            {funding.map(grant => (
              <FundingCard key={`${grant.organization}-${grant.title}`} {...grant} compact />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
