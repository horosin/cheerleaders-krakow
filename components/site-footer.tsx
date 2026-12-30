import Link from "next/link"

import { CurrentYear } from "@/components/current-year"
import { Icon } from "@/components/icon"
import { SocialLinks } from "@/components/social-links"
import { polishOnly, routes, type Locale } from "@/lib/i18n"
import type { SiteConfig } from "@/lib/content/types"

export function SiteFooter({ site, lang }: { site: SiteConfig; lang: Locale }) {
  const { email, phone, trainingVenue, mapUrl } = site.contact
  const address = trainingVenue && (
    <>
      <span className="block font-bold text-foreground">{lang === "pl" ? "Miejsce treningów" : "Training venue"}</span>
      <span className="block">{trainingVenue.name}</span>
      <span className="block">{trainingVenue.address}</span>
    </>
  )

  return (
    <footer className="mt-auto border-t bg-white pt-12 pb-6 text-sm text-muted-foreground lg:pt-16">
      <div className="site-wrap">
        <div className="grid gap-x-6 gap-y-8 min-[360px]:grid-cols-2 lg:grid-cols-[1.25fr_1fr_0.85fr_1.2fr] xl:gap-x-12">
          <div className="max-lg:col-span-full">
            <Link href={routes.home[lang]} className="inline-block text-2xl font-extrabold tracking-tight text-foreground">
              {site.logo ? <img src={site.logo} alt={site.title} width={156} height={88} loading="lazy" /> : site.title}
            </Link>
            {site.tagline && <p className="my-3 max-w-xs leading-relaxed">{site.tagline}</p>}
            <SocialLinks socials={site.socials} />
          </div>
          {site.footerColumns.filter(column => column.links?.length).map(column => (
            <div key={column.title}>
              <h2 className="mb-2 text-lg font-bold tracking-tight text-foreground">{column.title}</h2>
              {column.links?.map(link => {
                const FooterLink = link.href.includes("#") ? "a" : Link
                return (
                  <FooterLink
                    key={link.href}
                    href={link.href}
                    lang={link.lang}
                    hrefLang={polishOnly(link.href) ? "pl" : link.lang}
                    className="flex min-h-11 w-fit items-center gap-1.5 font-medium hover:text-primary"
                  >
                    {link.label}
                    {link.href.startsWith("https://") && <Icon name="arrow_outward" className="size-4 shrink-0" />}
                  </FooterLink>
                )
              })}
            </div>
          ))}
          <div className="min-w-0 max-lg:col-span-full">
            <h2 className="mb-2 text-lg font-bold tracking-tight text-foreground">{lang === "pl" ? "Kontakt" : "Contact"}</h2>
            {email && (
              <a href={`mailto:${email}`} className="flex min-h-11 w-fit max-w-full items-center gap-3 wrap-anywhere hover:text-primary">
                <Icon name="mail" className="size-5 shrink-0 text-primary" />
                {email}
              </a>
            )}
            {phone && (
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex min-h-11 w-fit items-center gap-3 hover:text-primary">
                <Icon name="phone" className="size-5 text-primary" />
                {phone}
              </a>
            )}
            {address && (
              <div className="mt-3 flex items-start gap-3 leading-relaxed">
                <Icon name="location_on" className="mt-0.5 size-5 shrink-0 text-primary" />
                {mapUrl ? (
                  <a className="group hover:text-primary" href={mapUrl}>
                    {address}
                    <span className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-bold text-primary group-hover:text-primary-hover">
                      {lang === "pl" ? "Pokaż na mapie" : "View on map"}
                      <Icon name="arrow_outward" className="size-4" />
                    </span>
                  </a>
                ) : <div>{address}</div>}
              </div>
            )}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between gap-6 border-t pt-5">
          <p className="text-xs leading-relaxed"><CurrentYear template={site.legal.copyright} /></p>
          <a className="text-link shrink-0 text-sm" href="#top">
            {lang === "pl" ? "Na górę" : "Back to top"}
            <Icon name="arrow_upward" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
