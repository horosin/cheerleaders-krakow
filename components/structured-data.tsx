import type { Graph, SportsOrganization, SportsTeam } from "schema-dts"

import type { NewsPost, SiteConfig, Team } from "@/lib/content/types"
import { locales, routes, type Locale } from "@/lib/i18n"
import { toAbsoluteUrl } from "@/lib/site-url"

function JsonLd({ nodes }: { nodes: Graph["@graph"] }) {
  const data: Graph = { "@context": "https://schema.org", "@graph": nodes }
  // CMS text must never be able to close the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

function club(site: SiteConfig) {
  return {
    "@type": "SportsOrganization",
    "@id": toAbsoluteUrl("/#club"),
    name: site.title,
    url: toAbsoluteUrl("/"),
    logo: site.logo ? toAbsoluteUrl(site.logo) : undefined,
    sport: "Cheerleading",
  } satisfies SportsOrganization
}

export function ClubData({ site, teams }: { site: SiteConfig; teams: Team[] }) {
  const organization = club(site)
  const { trainingVenue: venue, email, phone, mapUrl } = site.contact
  return (
    <JsonLd nodes={[
      {
        "@type": "WebSite",
        "@id": toAbsoluteUrl("/#website"),
        name: site.title,
        url: toAbsoluteUrl("/"),
        inLanguage: locales,
        publisher: { "@id": organization["@id"] },
      },
      {
        ...organization,
        description: site.tagline,
        email: email || undefined,
        telephone: phone || undefined,
        sameAs: site.socials.map(profile => profile.href),
        location: venue && {
          "@type": "Place",
          name: venue.name,
          hasMap: mapUrl,
          address: {
            "@type": "PostalAddress",
            streetAddress: venue.street,
            postalCode: venue.postalCode,
            addressLocality: venue.city,
            addressCountry: "PL",
          },
        },
        subOrganization: teams.map((team): SportsTeam => ({
          "@type": "SportsTeam",
          name: team.name,
          sport: organization.sport,
          logo: team.logo ? toAbsoluteUrl(team.logo) : undefined,
          coach: team.coach ? { "@type": "Person", name: team.coach } : undefined,
        })),
      },
    ]} />
  )
}

type BreadcrumbProps = {
  lang: Locale
  title: string
  parent?: { title: string; path: string }
}

export function BreadcrumbData({ lang, title, parent }: BreadcrumbProps) {
  const home = { title: lang === "pl" ? "Strona główna" : "Home", path: routes.home[lang] }
  const trail = [home, ...(parent ? [parent] : []), { title, path: undefined }]
  return (
    <JsonLd nodes={[{
      "@type": "BreadcrumbList",
      itemListElement: trail.map(({ title, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: title,
        item: path ? toAbsoluteUrl(path) : undefined,
      })),
    }]} />
  )
}

export function NewsArticleData({ post, site }: { post: NewsPost; site: SiteConfig }) {
  const url = toAbsoluteUrl(`/news/${post.slug}/`)
  const publisher = club(site)
  return (
    <JsonLd nodes={[{
      "@type": "NewsArticle",
      "@id": url + "#article",
      mainEntityOfPage: url,
      url,
      inLanguage: "pl",
      headline: post.title,
      description: post.excerpt,
      articleSection: post.category,
      datePublished: post.date,
      image: post.heroImage ? toAbsoluteUrl(post.heroImage) : undefined,
      author: publisher,
      publisher: { "@id": publisher["@id"] },
    }]} />
  )
}
