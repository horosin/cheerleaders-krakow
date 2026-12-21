import Link from "next/link"

import { ClubRibbon } from "@/components/club-ribbon"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import { NewsCard, SponsorCard, TeamCard } from "@/components/cards"
import { LogoCarousel } from "@/components/home/LogoCarousel"
import {
  formatDateLong,
  formatDateShort,
  getAllNewsPosts,
  getFunding,
  getHomePage,
} from "@/lib/content"

export default function HomePage() {
  const home = getHomePage()
  const newsPosts = getAllNewsPosts().slice(0, 3)
  const funding = getFunding().slice(0, 3)

  const titleParts = home.hero.title.split(" ")
  const highlight = titleParts.pop() ?? ""
  const prefix = titleParts.join(" ")

  return (
    <main>
      <section className="relative isolate flex min-h-[30rem] items-center overflow-hidden bg-background-soft py-25 md:min-h-[34rem] lg:py-20">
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
        id="teams"
        eyebrow={home.teamsSection.eyebrow}
        title={home.teamsSection.title}
      >
        {home.teamsSection.teams.map((item) => (
          <TeamCard key={item.name} {...item} />
        ))}
      </LogoCarousel>

      <section className="section-pad bg-background-soft">
        <div className="site-wrap">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-3 lg:mb-8">
            <SectionHeading {...home.newsSection} />
            <Link className="text-link max-sm:text-sm" href={home.newsSection.ctaHref}>
              {home.newsSection.ctaLabel}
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
      </section>

      <section className="site-wrap section-pad text-center">
        <SectionHeading
          eyebrow={home.eventHighlight.eyebrow}
          title={home.eventHighlight.title}
          className="mx-auto max-w-3xl"
        />
        <div className="mx-auto my-9 grid max-w-3xl gap-4 text-left md:grid-cols-2">
          <div className="flex items-center gap-5 rounded-xl bg-background-soft p-6">
            <Icon name="calendar_month" className="size-7 shrink-0 text-primary" />
            <div>
              <p className="text-xl font-bold tracking-tight">
                {formatDateLong(home.eventHighlight.date, "pl-PL")}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{home.eventHighlight.time}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 rounded-xl bg-background-soft p-6">
            <Icon name="location_on" className="size-7 shrink-0 text-primary" />
            <div>
              <p className="text-xl font-bold tracking-tight">{home.eventHighlight.location}</p>
              <p className="mt-1 text-sm text-muted-foreground">{home.eventHighlight.venue}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild>
            <Link href={home.eventHighlight.primaryCta.href}>
              {home.eventHighlight.primaryCta.label}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={home.eventHighlight.secondaryCta.href}>
              {home.eventHighlight.secondaryCta.label}
            </Link>
          </Button>
        </div>
      </section>

      <section className="section-pad bg-background-soft">
        <div className="site-wrap flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          <div className="w-full lg:w-5/12">
            <SectionHeading {...home.videoHighlight} />
            <Link className="text-link mt-4" href={home.videoHighlight.ctaHref}>
              {home.videoHighlight.ctaLabel}
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="aspect-video w-full rounded-xl bg-foreground lg:w-7/12"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            src={`https://www.youtube.com/embed/${home.videoHighlight.youtubeId}`}
            title={home.videoHighlight.title}
          />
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
              <Link href={home.ctaBand.primaryCta.href}>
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
        id="sponsors"
        eyebrow={home.sponsorsSection.eyebrow}
        title={home.sponsorsSection.title}
      >
        {home.sponsorsSection.sponsors.map((item) => (
          <SponsorCard key={item.name} {...item} />
        ))}
      </LogoCarousel>

      <section className="section-pad bg-background-soft">
        <div className="site-wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading {...home.fundingSummarySection} />
            <Link className="text-link" href={home.fundingSummarySection.ctaHref}>
              {home.fundingSummarySection.ctaLabel}
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
