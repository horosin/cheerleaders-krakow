import type { Metadata } from "next"
import type { Locale, Localized } from "@/lib/i18n"

export function toAbsoluteUrl(pathname: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL
  const base = siteUrl || "https://cheerleaders-krakow.pl"
  return `${base.replace(/\/+$/, "")}${pathname}`
}

export function sharingMetadata(lang: Locale): Metadata {
  const siteName = "Cheerleaders Kraków"
  return {
    metadataBase: new URL(toAbsoluteUrl("/")),
    openGraph: {
      siteName,
      locale: lang === "pl" ? "pl_PL" : "en_GB",
      images: [{ url: "/brand/cheerleaders-krakow.png", alt: siteName, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  }
}

export function alternates(paths: Localized<string>, lang: Locale) {
  const pl = toAbsoluteUrl(paths.pl)
  const en = toAbsoluteUrl(paths.en)
  return {
    canonical: lang === "pl" ? pl : en,
    languages: { pl, en, "x-default": pl },
  }
}
