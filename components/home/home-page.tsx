import Link from "next/link"

import type { Locale } from "@/lib/i18n"
import { ChampionshipArchive } from "@/components/championship/ChampionshipArchive"
import { ClubRibbon } from "@/components/club-ribbon"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import { NewsCard, SponsorCard, TeamCard } from "@/components/cards"
import { ChampionshipPromo } from "@/components/home/championship-promo"
import { LogoCarousel } from "@/components/home/LogoCarousel"
import {
  formatDateShort,
  getAllNewsPosts,
  getChampionshipOverview,
  getFunding,
  getHomePage,
} from "@/lib/content"

export function HomePage({ lang }: { lang: Locale }) {
  const home = getHomePage(lang)
  const event = getChampionshipOverview(lang)
  const newsPosts = lang === "pl" ? getAllNewsPosts().slice(0, 3) : []
  const funding = lang === "pl" ? getFunding().slice(0, 3) : []

  const titleParts = home.hero.title.split(" ")
  const highlight = titleParts.pop() ?? ""
  const prefix = titleParts.join(" ")

  return (
    <main>
      <link
        rel="stylesheet"
        href="/hero-ribbons.css"
        media="(prefers-reduced-motion: no-preference)"
        precedence="default"
      />
      <section className="relative isolate flex min-h-[30rem] items-center overflow-hidden bg-background-soft py-25 md:min-h-[34rem] lg:py-20">
        <ClubRibbon
          side="left"
          className="hero-ribbon-left -bottom-20 -left-[4%] w-[min(49vw,11.5rem)] md:-bottom-[6%] md:-left-[6%] md:w-[min(35vw,34rem)] lg:-left-[2%]"
        />
        <ClubRibbon
          side="right"
          className="hero-ribbon-right -top-24 -right-[3%] w-[min(49vw,11.5rem)] md:-top-[10%] md:-right-[7%] md:w-[min(35vw,34rem)] lg:-right-[5%]"
        />
        <div className="site-wrap text-center">
          <h1 className="display-title">
            {prefix}{" "}
            <span className="block text-primary italic">{highlight}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-lg text-lg leading-snug text-balance sm:text-xl lg:text-2xl">
            {home.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Button asChild size="lg" className="max-[360px]:w-48">
              <Link href={home.hero.primaryCta.href}>
                {home.hero.primaryCta.label}
                <Icon name="arrow_forward" className="size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="max-[360px]:w-48">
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

      <section className="section-pad bg-background-soft">
        {lang === "pl" ? (
          <div className="site-wrap">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-3 lg:mb-8">
              <SectionHeading {...home.clubSection} />
              <Link className="text-link max-sm:text-sm" href={home.clubSection.ctaHref}>
                {home.clubSection.ctaLabel}
                <Icon name="arrow_forward" className="size-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:max-lg:[&>article:first-child:nth-last-child(odd)]:col-span-2 lg:grid-cols-3 xl:gap-6">
              {newsPosts.map((post) => (
                <NewsCard
                  key={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={formatDateShort(post.date)}
                  category={post.category}
                  href={`/news/${post.slug}/`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="site-wrap grid items-center gap-8 md:grid-cols-2 lg:gap-16">
            {home.clubSection.image && (
              <img
                className="aspect-4/3 w-full rounded-xl object-cover object-[50%_39%]"
                src={home.clubSection.image}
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

      <section className="section-pad">
        <div className="site-wrap grid items-center gap-6 lg:grid-cols-[5fr_7fr] lg:gap-x-16">
          <div>
            <SectionHeading {...home.videoHighlight} />
            <Link className="text-link mt-4" href={home.videoHighlight.ctaHref}>
              {home.videoHighlight.ctaLabel}
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="aspect-video w-full rounded-xl bg-foreground lg:col-start-2 lg:row-span-2 lg:row-start-1"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            src={`https://www.youtube.com/embed/${home.youtubeId}`}
            title={home.videoHighlight.title}
          />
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

      <section id="kontakt" className="section-pad bg-primary text-primary-foreground">
        <div className="site-wrap text-center">
          <h2 className="section-title">{home.ctaBand.title}</h2>
          <p className="mx-auto my-8 max-w-2xl text-lg leading-relaxed text-pretty">
            {home.ctaBand.description}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="inverse" size="lg">
              <Link href={home.ctaBand.primaryCta.href} hrefLang="pl">
                {home.ctaBand.primaryCta.label}
                <Icon name="arrow_outward" className="size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" className="border-white/80 focus-visible:outline-white">
              <Link href={home.ctaBand.secondaryCta.href}>
                {home.ctaBand.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      </section>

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
          <div className="mt-9 grid gap-6 empty:hidden md:grid-cols-2 lg:grid-cols-3">
            {funding.map((grant) => (
              <article
                key={`${grant.organization}-${grant.title}`}
                className="rounded-xl bg-white p-6"
              >
                <div className="mb-4 flex items-center gap-4">
                  <Icon
                    name={grant.icon}
                    className="size-7 shrink-0"
                    style={{ color: grant.accentColor }}
                  />
                  <div>
                    <h3 className="text-lg leading-tight font-bold tracking-tight">{grant.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{grant.organization}</p>
                  </div>
                </div>
                <p className="mb-3 text-sm font-bold text-primary">
                  {grant.period}
                  {grant.supportAmount && ` · Wsparcie: ${grant.supportAmount}`}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">{grant.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
