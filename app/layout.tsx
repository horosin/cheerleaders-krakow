import type { Metadata } from "next"
import "./globals.css"
import { pageMetadata, siteUrl } from "@/lib/seo"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GoogleAnalytics } from "@/components/google-analytics"
import {
  getChampionshipNavItems,
  getPozostalePages,
  getSiteConfig,
} from "@/lib/content"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ title: getSiteConfig().title, path: "/" }),
  alternates: undefined,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteConfig()
  const pozostalePages = getPozostalePages()
  const championshipNavItems = getChampionshipNavItems()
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
    if (item.autoChildren === "championship") {
      const older = championshipNavItems.slice(1)
      return {
        ...item,
        children: [
          ...(item.children ?? []),
          ...older.map((entry) => ({
            label: entry.year ? String(entry.year) : entry.slug,
            href: entry.href,
          })),
        ],
      }
    }
    return item
  })
  return (
    <html lang="pl">
      <head>
        {["barlow", "dm-sans"].flatMap((font) => ["latin", "latin-ext"].map((subset) => (
          <link key={`${font}-${subset}`} rel="preload" href={`/fonts/${font}-${subset}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" fetchPriority={font === "dm-sans" ? "low" : "auto"} />
        )))}
      </head>
      <body className="club-site min-h-screen antialiased">
        <SiteHeader site={{ title: site.title, nav: resolvedNav, cta: site.cta }} />
        <div id="tresc" tabIndex={-1}>{children}</div>
        <SiteFooter site={site} analytics={<GoogleAnalytics hostname={new URL(siteUrl).hostname} />} />
      </body>
    </html>
  )
}
