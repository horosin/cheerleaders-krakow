import "@fontsource-variable/dm-sans"
import "@fontsource-variable/dm-sans/wght-italic.css"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GoogleAnalytics } from "@/components/google-analytics"
import { getChampionshipOverview, getPozostalePages, getSiteConfig } from "@/lib/content"
import { routes, type Locale } from "@/lib/i18n"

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
      <body className="min-h-screen font-sans antialiased selection:bg-primary selection:text-primary-foreground">
        <GoogleAnalytics />
        <SiteHeader lang={lang} site={{ ...site, nav }} />
        {children}
        <SiteFooter lang={lang} site={{ ...site, footerColumns }} />
      </body>
    </html>
  )
}
