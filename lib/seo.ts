import type { Metadata } from "next"
import { getSiteConfig } from "@/lib/content"

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? "https://cheerleaders-krakow.pl").replace(/\/+$/, "")
export const socialPhoto = "/photos/podium-og.jpg"

export function pageMetadata({ title, description, path, image = socialPhoto, publishedTime }: {
  title: string
  description?: string
  path: string
  image?: string
  publishedTime?: string
}): Metadata {
  const site = getSiteConfig()
  const summary = description || site.tagline
  const fullTitle = title === site.title ? title : `${title} | ${site.title}`
  return {
    title: { absolute: fullTitle },
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      type: publishedTime ? "article" : "website",
      ...(publishedTime ? { publishedTime } : {}),
      title: fullTitle,
      description: summary,
      url: path,
      locale: "pl_PL",
      siteName: site.title,
      images: [{ url: image, ...(image === socialPhoto ? { width: 1200, height: 630, alt: "Cheerleaders Kraków na podium" } : {}) }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: summary, images: [image] },
  }
}
