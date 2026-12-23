import type { Metadata } from "next"
import { getSiteConfig } from "@/lib/content"
import type { NewsPost } from "@/lib/content/types"
import type { Locale, Localized } from "@/lib/i18n"

export function toAbsoluteUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://cheerleaders-krakow.pl"
  return new URL(path.replace(/^\//, ""), base.replace(/\/+$/, "") + "/").href
}

type PageMetadata = {
  lang: Locale
  path: string | Localized<string>
  title: string
  description: string
  includeSiteName?: boolean
  article?: NewsPost
}

export function pageMetadata({ lang, path, title, description, includeSiteName = true, article }: PageMetadata): Metadata {
  const siteName = getSiteConfig(lang).title
  const pageTitle = includeSiteName ? `${title} | ${siteName}` : title
  const canonical = toAbsoluteUrl(typeof path === "string" ? path : path[lang])
  const languages = typeof path === "string" ? undefined : {
    pl: toAbsoluteUrl(path.pl),
    en: toAbsoluteUrl(path.en),
    "x-default": toAbsoluteUrl(path.pl),
  }
  const image = article?.heroImage
    ? { url: toAbsoluteUrl(article.heroImage), alt: article.heroImageAlt }
    : { url: toAbsoluteUrl("/brand/cheerleaders-krakow.png"), alt: siteName, width: 1200, height: 630 }

  return {
    title: pageTitle,
    description: description?.trim() || pageTitle,
    alternates: { canonical, languages },
    openGraph: {
      ...(article
        ? { type: "article", publishedTime: article.date, section: article.category }
        : { type: "website" }),
      url: canonical,
      siteName,
      locale: lang === "pl" ? "pl_PL" : "en_GB",
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  }
}
