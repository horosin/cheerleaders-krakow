import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, CalendarDays, Play } from "lucide-react"
import { Action, NewsRows, PodiumPhoto, TextLink } from "@/components/club-ui"
import { JsonLd } from "@/components/json-ld"
import { formatDateLong, formatDateRange, getAllNewsPosts, getChampionshipContentBySlug, getChampionshipSlugs, getFunding, getFeaturedEvent, getHomePage, getSiteConfig } from "@/lib/content"
import { pageMetadata, siteUrl, socialPhoto } from "@/lib/seo"

const site = getSiteConfig()
export const metadata = pageMetadata({ title: site.title, path: "/" })

const optimizedSponsorLogos = new Set([
  "malopolska-bw.png", "krakow.jpg", "mdk.png", "zarzad.png",
  "polska.png", "unnamed-1.png", "unnamed-1.jpg",
])

function sponsorImage(src: string) {
  const name = src.replace(/^\/uploads\//, "")
  return optimizedSponsorLogos.has(name) ? `/photos/partnerzy/${name}.webp` : src
}

export default function HomePage() {
  const home = getHomePage()
  const posts = getAllNewsPosts().slice(0, 3)
  const funding = getFunding().slice(0, 3)
  const championships = getChampionshipSlugs().flatMap((slug) => {
    const event = getChampionshipContentBySlug(slug, "pl")
    return event ? [{ ...event, slug }] : []
  })
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(new Date())
  const upcoming = championships.filter(({ page }) => page.dateStart && (page.dateEnd || page.dateStart) >= today).at(-1)
  const championship = upcoming ?? championships[0]
  const highlight = getFeaturedEvent(home, today)
  const titleEnd = home.hero.title.lastIndexOf(" ")
  const photoCaption = home.hero.imageCaption || (!home.hero.image ? "Na podium mistrzostw Polski" : undefined)
  const eventTitle = highlight ? highlight.title : championship?.page.title
  const championshipHref = championship && championship.slug !== championships[0]?.slug
    ? `/${championship.slug}/` : "/championship/"

  return (
    <main className="club-home">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": ["SportsTeam", "Organization"],
        "@id": `${siteUrl}/#klub`,
        name: site.title,
        sport: "Cheerleading",
        url: siteUrl,
        image: `${siteUrl}${socialPhoto}`,
        description: site.tagline,
        email: site.contact?.email,
        telephone: site.contact?.phone,
        sameAs: site.socials?.map((social) => social.href),
      }} />
      <section className="club-hero">
        <div className="club-wrap club-hero-grid">
          <div className="club-hero-copy">
            <p className="club-hero-category">Cheerleading sportowy</p>
            <h1 className="club-display">{titleEnd < 0 ? home.hero.title : <>{home.hero.title.slice(0, titleEnd)} <em>{home.hero.title.slice(titleEnd + 1)}</em></>}</h1>
            <p className="club-lead">{home.hero.subtitle}</p>
            <div className="club-action-row">
              <Action href={home.hero.primaryCta.href}>{home.hero.primaryCta.label}</Action>
              <TextLink href={home.hero.secondaryCta.href}>{home.hero.secondaryCta.label}</TextLink>
            </div>
          </div>
          <figure className="club-hero-photo">
            {home.hero.image && home.hero.image !== "/uploads/cheer.jpg"
              ? <Image src={home.hero.image} alt={home.hero.imageAlt || ""} width={1200} height={1050} unoptimized fetchPriority="high" loading="eager" />
              : <PodiumPhoto priority alt={home.hero.imageAlt} />}
            {photoCaption && <figcaption>{photoCaption}</figcaption>}
          </figure>
        </div>
      </section>

      {eventTitle && (
        <section className="club-wrap club-event-strip" aria-labelledby="home-event">
          <div className="club-event-inner">
            <div className="club-event-heading">
              <CalendarDays size={23} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="club-kicker">{highlight ? highlight.eyebrow : upcoming ? "Nadchodzące zawody" : "Ostatnia edycja"}</p>
                <h2 id="home-event">{eventTitle}</h2>
              </div>
            </div>
            <div className="club-event-info">
              {highlight ? <>
                <time dateTime={highlight.date}>{formatDateLong(highlight.date, "pl-PL")}</time>
                <span>{[highlight.venue, highlight.location, highlight.time].filter(Boolean).join(" · ")}</span>
              </> : championship && <>
                <time dateTime={championship.page.dateStart}>{formatDateRange(championship.page.dateStart, championship.page.dateEnd || championship.page.dateStart, "pl-PL")}</time>
                <span>{championship.sections.find((section) => section.id === "venue")?.address?.split(",")[0] || championship.page.location}</span>
              </>}
            </div>
            <div className="club-action-row">
              <TextLink href={highlight ? highlight.primaryCta.href : championshipHref}>{highlight ? highlight.primaryCta.label : "Informacje o zawodach"}</TextLink>
              {highlight && highlight.secondaryCta?.href && <TextLink href={highlight.secondaryCta.href}>{highlight.secondaryCta.label}</TextLink>}
            </div>
          </div>
        </section>
      )}

      <section className="club-wrap club-section" aria-labelledby="latest-news">
        <div className="club-section-head">
          <div><p className="club-kicker">{home.newsSection.eyebrow}</p><h2 className="club-heading" id="latest-news">{home.newsSection.title}</h2></div>
          <TextLink href={home.newsSection.ctaHref}>{home.newsSection.ctaLabel}</TextLink>
        </div>
        {posts.length > 0 && <NewsRows posts={posts} />}
      </section>

      <section className="club-join-strip" id="teams">
        <div className="club-wrap club-join-inner">
          <div>
            <p className="club-kicker">{home.teamsSection.eyebrow}</p>
            <h2 className="club-heading">{home.ctaBand.title}</h2>
            <p className="club-lead">{home.ctaBand.description}</p>
            <div className="club-action-row">
              <Action href={home.ctaBand.secondaryCta.href}>{home.ctaBand.secondaryCta.label}</Action>
              <TextLink href={home.ctaBand.primaryCta.href}>{home.ctaBand.primaryCta.label}</TextLink>
            </div>
          </div>
          <div className="club-home-roster">
            <h3>{home.teamsSection.title}</h3>
            {home.teamsSection.subtitle && <p>{home.teamsSection.subtitle}</p>}
            <ul role="list">{home.teamsSection.teams.map((team) => <li key={team.name}>{team.name}</li>)}</ul>
            <TextLink href="/zespoly/">Zespoły i trenerzy</TextLink>
          </div>
        </div>
      </section>

      <section className="club-wrap club-section club-video">
        <div>
          <p className="club-kicker">{home.videoHighlight.eyebrow}</p>
          <h2 className="club-heading">{home.videoHighlight.title}</h2>
          <p className="club-lead">{home.videoHighlight.description}</p>
        </div>
        <div className="club-action-row">
          {home.videoHighlight.youtubeId && <Action href={`https://www.youtube.com/watch?v=${encodeURIComponent(home.videoHighlight.youtubeId)}`}><Play size={16} aria-hidden="true" /> Obejrzyj na YouTube</Action>}
          <TextLink href={home.videoHighlight.ctaHref}>{home.videoHighlight.ctaLabel}</TextLink>
        </div>
      </section>

      <section className="club-partners">
        <div className="club-wrap club-section">
          <p className="club-kicker">{home.sponsorsSection.eyebrow}</p>
          <h2 className="club-heading">{home.sponsorsSection.title}</h2>
          <ul className="club-sponsor-logos" role="list">
            {home.sponsorsSection.sponsors.map((sponsor) => {
              const logo = sponsor.logo ? <Image src={sponsorImage(sponsor.logo)} width={148} height={80} alt={sponsor.name} unoptimized /> : sponsor.name
              return <li key={sponsor.name}>{sponsor.href ? <Link href={sponsor.href} prefetch={false}>{logo}</Link> : logo}</li>
            })}
          </ul>
          <div className="club-section-head club-funding-brief">
            <div><p className="club-kicker">{home.fundingSummarySection.eyebrow}</p><h3>{home.fundingSummarySection.title}</h3><p>{home.fundingSummarySection.description}</p></div>
            <TextLink href={home.fundingSummarySection.ctaHref}>{home.fundingSummarySection.ctaLabel}</TextLink>
          </div>
          <ul className="club-funding-grid" role="list">
            {funding.map((grant) => <li key={`${grant.organization}-${grant.title}`}>
              <p className="club-kicker">{grant.organization} · {grant.period}</p>
              <h4>{grant.title}</h4>
              <p>{grant.summary}</p>
              {grant.supportAmount && <strong>{grant.supportAmount}</strong>}
            </li>)}
          </ul>
        </div>
      </section>
      <div className="club-wrap club-bottom-link"><Link href="/kontakt/" prefetch={false}>Kontakt z klubem <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </main>
  )
}
