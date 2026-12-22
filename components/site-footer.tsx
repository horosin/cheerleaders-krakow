import Link from "next/link"

import { polishOnly, type Locale } from "@/lib/i18n"
import type { SiteConfig } from "@/lib/content/types"
import { Icon } from "@/components/icon"
import { CurrentYear } from "@/components/current-year"

export function SiteFooter({ site, lang }: { site: SiteConfig; lang: Locale }) {
  const footerColumns = (site.footerColumns ?? []).filter(
    (column) => (column.links?.length ?? 0) > 0
  )
  const socials = site.socials ?? []

  const email = site.contact?.email?.trim()
  const phone = site.contact?.phone?.trim()
  const addressLines = (site.contact?.addressLines ?? []).filter((line) =>
    line.trim()
  )
  const hasContactInfo = Boolean(email || phone || addressLines.length)

  return (
    <footer className="mt-auto border-t bg-white pt-16 pb-8">
      <div className="site-wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 text-primary">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
                {site.title}
              </h2>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {site.tagline}
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h3 className="text-lg font-bold tracking-tight">
                {column.title}
              </h3>
              <div className="flex flex-col">
                {column.links?.map((link) => {
                  // A native fragment link also scrolls on repeated visits to the same hash.
                  const FooterLink = link.href.includes("#") ? "a" : Link
                  return (
                    <FooterLink
                      key={link.label}
                      href={link.href}
                      lang={link.lang}
                      hrefLang={polishOnly(link.href) ? "pl" : link.lang}
                      className="group flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span className="w-1 h-1 rounded-full bg-rose-stripe group-hover:bg-primary transition-colors" />
                      {link.label}
                      {link.href.startsWith("https://") && <Icon name="arrow_outward" className="size-4" />}
                    </FooterLink>
                  )
                })}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-bold tracking-tight">{lang === "pl" ? "Kontakt" : "Contact"}</h3>
            <div className="flex flex-col gap-4">
              {hasContactInfo ? (
                <>
                  {email ? (
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-primary" />
                      <a className="break-all hover:text-primary" href={`mailto:${email}`}>
                        {email}
                      </a>
                    </div>
                  ) : null}
                  {phone ? (
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-primary" />
                      <a className="hover:text-primary" href={`tel:${phone.replace(/\s/g, "")}`}>
                        {phone}
                      </a>
                    </div>
                  ) : null}
                  {addressLines.length > 0 ? (
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Icon
                        name="location_on"
                        className="mt-0.5 size-5 shrink-0 text-primary"
                      />
                      <span>
                        {addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                    </div>
                  ) : null}
                </>
              ) : (
                <p className="text-muted-foreground text-sm">{lang === "pl" ? "Dane dostępne wkrótce" : "Contact details coming soon"}</p>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground text-xs text-center md:text-left">
            <CurrentYear template={site.legal.copyright} />
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="flex min-h-11 items-center text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="text-sm font-bold">
                  {social.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
