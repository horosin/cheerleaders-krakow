import Link from "next/link"

import { Icon } from "@/components/icon"
import { NewsCard } from "@/components/cards"
import { TeamsCarousel } from "@/components/home/TeamsCarousel"
import { SponsorsCarousel } from "@/components/home/SponsorsCarousel"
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
      <section className="relative w-full border-b border-pink-100 overflow-hidden min-h-[600px] lg:min-h-[85vh] flex items-center justify-center bg-hero-gradient">
        <div
          aria-hidden
          className="halftone absolute -top-10 -right-10 h-[420px] w-[520px] text-marigold/40 sm:text-marigold/60 pointer-events-none [mask-image:radial-gradient(closest-side,black,transparent)]"
        />
        <div
          aria-hidden
          className="halftone absolute -bottom-16 -left-16 h-[380px] w-[560px] text-primary/35 pointer-events-none [mask-image:radial-gradient(closest-side,black,transparent)]"
        />
        <div className="relative z-20 flex flex-col gap-8 w-full min-w-0 max-w-5xl px-4 text-center">
          <div className="flex flex-col items-center">
            <h1 className="text-text-dark text-[min(15vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-[7rem] font-serif font-bold leading-[0.95] tracking-tight mb-6 drop-shadow-sm">
              {prefix} <br />
              <span className="italic text-primary-hover relative inline-block">
                {highlight}
                <svg
                  aria-hidden
                  className="absolute -bottom-1 left-[4%] w-[92%] h-4 text-marigold -z-10"
                  preserveAspectRatio="none"
                  viewBox="0 0 100 12"
                >
                  <path
                    d="M1 8 C 20 3, 45 10, 62 6 S 90 4, 99 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-gray-700 text-xl md:text-2xl font-light max-w-2xl mx-auto leading-relaxed">
              {home.hero.subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 justify-center mt-4">
            <Link
              href={home.hero.primaryCta.href}
              className="h-14 px-10 rounded-full bg-primary text-white text-lg font-bold hover:bg-primary-hover transition-all shadow-[0_20px_40px_-15px_rgba(236,72,153,0.3)] hover:-translate-y-1 flex items-center justify-center"
            >
              {home.hero.primaryCta.label}
            </Link>
            <Link
              href={home.hero.secondaryCta.href}
              className="h-14 px-10 rounded-full bg-white text-text-dark border border-gray-200 text-lg font-bold hover:bg-gray-50 transition-all shadow-lg hover:-translate-y-1 flex items-center justify-center"
            >
              {home.hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      <TeamsCarousel
        eyebrow={home.teamsSection.eyebrow}
        title={home.teamsSection.title}
        teams={home.teamsSection.teams}
      />

      <section className="py-32 bg-background-soft">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10">
          <div className="flex items-end justify-between mb-12 border-b border-pink-200 pb-6">
            <div>
              <h2 className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2 pl-1">
                {home.newsSection.eyebrow}
              </h2>
              <h3 className="text-text-dark text-3xl font-serif font-bold tracking-tight">
                {home.newsSection.title}
              </h3>
            </div>
            <Link
              className="hidden sm:flex text-gray-500 font-medium text-sm hover:text-primary transition-colors items-center gap-2 group border-b border-transparent hover:border-primary pb-0.5"
              href={home.newsSection.ctaHref}
            >
              {home.newsSection.ctaLabel}
              <Icon
                name="arrow_forward"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

      <section className="bg-ink text-white py-20 relative overflow-hidden">
        <div
          aria-hidden
          className="halftone absolute -top-12 -left-12 h-[360px] w-[520px] text-primary/40 pointer-events-none [mask-image:radial-gradient(closest-side,black,transparent)]"
        />
        <div
          aria-hidden
          className="halftone absolute -bottom-12 -right-12 h-[340px] w-[480px] text-marigold/35 pointer-events-none [mask-image:radial-gradient(closest-side,black,transparent)]"
        />
        <div className="max-w-[1000px] mx-auto px-4 lg:px-10 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-marigold/40 w-fit mx-auto mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-marigold animate-pulse motion-reduce:animate-none" />
            <span className="text-marigold text-xs font-bold uppercase tracking-[0.2em]">
              {home.eventHighlight.eyebrow}
            </span>
          </div>
          <h2 className="text-white text-3xl md:text-5xl font-serif font-bold leading-tight mb-10 text-balance">
            {home.eventHighlight.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
            {[
              {
                icon: "calendar_month",
                label: "Data i godzina",
                value: formatDateLong(home.eventHighlight.date, "pl-PL"),
                detail: home.eventHighlight.time,
              },
              {
                icon: "location_on",
                label: "Lokalizacja",
                value: home.eventHighlight.location,
                detail: home.eventHighlight.venue,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06]"
              >
                <div className="w-16 md:w-20 flex items-center justify-center bg-primary">
                  <Icon name={item.icon} className="size-7 text-white" />
                </div>
                <div className="p-6 text-left flex flex-col justify-center">
                  <span className="text-pink-200/80 text-[10px] font-bold uppercase tracking-wider mb-1">
                    {item.label}
                  </span>
                  <h3 className="text-white font-serif font-bold text-2xl">
                    {item.value}
                  </h3>
                  <p className="text-pink-100/75 text-sm mt-1">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={home.eventHighlight.primaryCta.href}
              className="inline-flex h-11 items-center justify-center px-7 rounded-full bg-primary text-white text-sm font-bold hover:bg-primary-hover transition-colors"
            >
              {home.eventHighlight.primaryCta.label}
            </Link>
            <Link
              href={home.eventHighlight.secondaryCta.href}
              className="inline-flex h-11 items-center justify-center px-7 rounded-full border border-white/30 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              {home.eventHighlight.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background-soft">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-5/12">
              <h2 className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-3">
                {home.videoHighlight.eyebrow}
              </h2>
              <h3 className="text-text-dark text-3xl lg:text-4xl font-serif font-bold mb-4">
                {home.videoHighlight.title}
              </h3>
              <p className="text-gray-600 mb-6 font-light leading-relaxed">
                {home.videoHighlight.description}
              </p>
              <Link
                className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
                href={home.videoHighlight.ctaHref}
              >
                {home.videoHighlight.ctaLabel}
                <Icon name="arrow_forward" className="size-4" />
              </Link>
            </div>
            <div className="w-full lg:w-7/12">
              <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl shadow-pink-100 border border-pink-100 relative group">
                <iframe
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                  frameBorder={0}
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={`https://www.youtube.com/embed/${home.videoHighlight.youtubeId}?si=placeholder`}
                  title="YouTube video player"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontakt" className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#be185d]" />
        <div
          aria-hidden
          className="halftone absolute inset-y-0 right-0 w-1/2 text-white/15 pointer-events-none [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="max-w-[960px] mx-auto px-4 text-center relative z-10">
          <h2 className="text-white text-5xl lg:text-6xl font-serif font-bold mb-6 tracking-tight">
            {home.ctaBand.title}
          </h2>
          <p className="text-pink-100 text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            {home.ctaBand.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              href={home.ctaBand.primaryCta.href}
              className="bg-white text-primary text-base font-bold py-4 px-12 rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] hover:bg-pink-50 hover:scale-105 transition-all"
            >
              {home.ctaBand.primaryCta.label}
            </Link>
            <Link
              href={home.ctaBand.secondaryCta.href}
              className="bg-transparent border border-white/30 text-white text-base font-bold py-4 px-12 rounded-full hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              {home.ctaBand.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      <SponsorsCarousel
        eyebrow={home.sponsorsSection.eyebrow}
        title={home.sponsorsSection.title}
        sponsors={home.sponsorsSection.sponsors}
      />

      <section className="py-16 bg-background-soft border-t border-pink-100">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-pink-100 mb-3 shadow-sm">
                <Icon name="verified" className="size-4 text-primary" />
                <span className="text-primary text-xs font-bold uppercase tracking-wider">
                  {home.fundingSummarySection.eyebrow}
                </span>
              </div>
              <h2 className="text-text-dark text-3xl font-serif font-bold tracking-tight mb-2">
                {home.fundingSummarySection.title}
              </h2>
              <p className="text-gray-600 text-base font-light leading-relaxed">
                {home.fundingSummarySection.description}
              </p>
            </div>
            <Link
              href={home.fundingSummarySection.ctaHref}
              className="mt-4 md:mt-0 px-6 py-2 bg-white text-primary border border-pink-100 rounded-full font-bold text-sm shadow-sm hover:shadow-md hover:bg-pink-50 transition-all flex items-center gap-2"
            >
              {home.fundingSummarySection.ctaLabel}
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {funding.map((grant) => (
              <div
                key={`${grant.title}-${grant.organization}`}
                className="bg-white p-6 rounded-2xl shadow-sm border border-pink-50 hover:shadow-lg hover:border-pink-100 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center p-2 border border-gray-100">
                    <Icon
                      name={grant.icon}
                      className="size-6 text-gray-400"
                      style={{ color: grant.accentColor }}
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base leading-tight">
                      {grant.title}
                    </h4>
                    <span className="text-[11px] text-gray-500 font-medium uppercase tracking-wide">
                      {grant.organization}
                    </span>
                  </div>
                </div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex rounded-full bg-pink-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary">
                    {grant.period}
                  </span>
                  {grant.supportAmount && (
                    <span className="inline-flex rounded-full bg-gray-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gray-600">
                      Wsparcie: {grant.supportAmount}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {grant.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
