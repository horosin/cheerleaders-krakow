import type { Metadata } from "next"
import "@fontsource-variable/dm-sans"
import "@fontsource-variable/dm-sans/wght-italic.css"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GoogleAnalytics } from "@/components/google-analytics"
import {
  getChampionshipOverview,
  getPozostalePages,
  getSiteConfig,
} from "@/lib/content"

export const metadata: Metadata = {
  title: "Cheerleaders Kraków",
  description:
    "Elegancja, pasja i przyjaźń. Cheerleaders Kraków to stowarzyszenie cheerleadingu w Krakowie.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteConfig()
  const pozostalePages = getPozostalePages()
  const championship = getChampionshipOverview()
  const resolvedNav = site.nav.map((item) => {
    if (item.autoChildren === "pozostale") {
      const dynamicChildren = pozostalePages.map((page) => ({
        label: page.navLabel ?? page.title,
        href: `/pozostale/${page.slug}/`,
      }))
      return {
        ...item,
        children: [...(item.children ?? []), ...dynamicChildren],
      }
    }
    if (item.autoChildren === "championship" && championship) {
      const { year, href, infoLabel, registration, english, englishRegistration, archive } = championship
      const otherLinks = item.children ?? []
      return {
        ...item,
        year,
        href,
        children: [
          ...(registration ? [registration] : []),
          ...(english ? [english] : []),
          ...(englishRegistration ? [englishRegistration] : []),
          ...otherLinks,
        ],
        englishMenu: english ? {
          href: english.href,
          children: [
            ...(englishRegistration ? [englishRegistration] : []),
            { label: infoLabel, href },
            ...(registration ? [registration] : []),
            ...otherLinks,
          ],
        } : undefined,
        archive,
      }
    }
    return item
  })
  const footerColumns = (site.footerColumns ?? []).map((column) => ({
    ...column,
    links: column.links?.flatMap((link) => {
      if (link.href === "/#archiwum-zawodow" && !championship?.archive.length) return []
      if (link.href !== "/championship/" || !championship) return [link]
      const { year, href, registration, english } = championship
      return [
        { label: year ? `${link.label} ${year}` : link.label, href },
        ...(registration ? [registration] : []),
        ...(english ? [english] : []),
      ]
    }),
  }))
  const resolvedSite = { ...site, nav: resolvedNav, footerColumns }
  return (
    <html lang="pl">
      <body className="min-h-screen font-sans antialiased selection:bg-primary selection:text-primary-foreground">
        <GoogleAnalytics />
        <SiteHeader site={resolvedSite} />
        {children}
        <SiteFooter site={resolvedSite} />
      </body>
    </html>
  )
}
