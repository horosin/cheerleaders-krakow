import "@fontsource-variable/dm-sans"
import "@fontsource-variable/dm-sans/wght-italic.css"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GoogleAnalytics } from "@/components/google-analytics"
import { getChampionshipOverview, getPozostalePages, getSiteConfig } from "@/lib/content"
import { routes, type Locale } from "@/lib/i18n"
import { toAbsoluteUrl } from "@/lib/site-url"

// Next uses the origin to keep our trailing slash policy off external URLs.
export const metadata = { metadataBase: new URL(toAbsoluteUrl("/")) }

export function SiteLayout({ children, lang }: { children: React.ReactNode; lang: Locale }) {
  const site = getSiteConfig(lang)
  const championship = getChampionshipOverview(lang)
  const nav = site.nav.map((item) => {
    if (item.autoChildren === "pozostale") {
      const dynamicChildren = getPozostalePages().map((page) => ({
        label: page.navLabel ?? page.title,
        href: `/pozostale/${page.slug}/`,
      }))
      return {
        ...item,
        children: [...(item.children ?? []), ...dynamicChildren],
      }
    }
    if (item.autoChildren === "championship" && championship) {
      const { year, href, registration, english, englishRegistration, archive } = championship
      return {
        ...item,
        year,
        href,
        children: [
          ...(registration ? [registration] : []),
          ...(championship.shirts ? [championship.shirts] : []),
          ...(english ? [english] : []),
          ...(englishRegistration ? [englishRegistration] : []),
          ...(item.children ?? []),
        ],
        archive,
      }
    }
    return item
  })
  const footerColumns = (site.footerColumns ?? []).map((column) => ({
    ...column,
    links: column.links?.flatMap((link) => {
      if (link.href === `${routes.home[lang]}#archiwum-zawodow` && !championship?.archive.length) return []
      if (link.href !== routes.championship[lang] || !championship) return [link]
      const { year, href, registration, english } = championship
      return [
        { label: year ? `${link.label} ${year}` : link.label, href },
        ...(registration ? [registration] : []),
        ...(english ? [english] : []),
      ]
    }),
  }))

  return (
    <html lang={lang}>
      <body id="top" className="flex min-h-screen flex-col font-sans antialiased selection:bg-primary selection:text-primary-foreground">
        <GoogleAnalytics />
        <a
          href="#content"
          className="sr-only z-[60] rounded-full bg-primary font-bold text-white focus:fixed focus:top-3 focus:left-4 focus:not-sr-only focus:px-6 focus:py-3"
        >
          {lang === "pl" ? "Przejdź do treści" : "Skip to content"}
        </a>
        <SiteHeader lang={lang} site={{ ...site, nav }} />
        <div id="content" tabIndex={-1} className="focus:outline-none">{children}</div>
        <SiteFooter lang={lang} site={{ ...site, footerColumns }} />
      </body>
    </html>
  )
}
