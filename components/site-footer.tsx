import Link from "next/link"

import type { SiteConfig } from "@/lib/content/types"
import { Icon } from "@/components/icon"
import { CurrentYear } from "@/components/current-year"
import { BrandLogo } from "@/components/brand-logo"

export function SiteFooter({ site }: { site: SiteConfig }) {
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
    <footer className="relative overflow-hidden bg-ink text-pink-100/75 border-t-4 border-primary pt-20 pb-12 mt-auto">
      <div
        aria-hidden
        className="halftone absolute -top-16 -right-16 h-[380px] w-[560px] text-primary/30 pointer-events-none [mask-image:radial-gradient(closest-side,black,transparent)]"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <Link href="/" className="group block w-[220px] rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <BrandLogo
                ink="#fce7f3"
                misprint="var(--primary)"
                label={site.title}
                className="[--misprint:2.5px]"
              />
            </Link>
            <p className="text-pink-100/70 text-sm leading-relaxed max-w-xs">
              {site.tagline}
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-6">
              <h3 className="text-white font-serif font-bold text-lg">
                {column.title}
              </h3>
              <div className="flex flex-col gap-3">
                {column.links?.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-pink-100/75 text-sm hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary group-hover:bg-marigold transition-colors" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-serif font-bold text-lg">Kontakt</h3>
            <div className="flex flex-col gap-4">
              {hasContactInfo ? (
                <>
                  {email ? (
                    <div className="flex items-start gap-3 text-pink-100/75 text-sm">
                      <Icon name="mail" className="size-5 text-pink-300 mt-0.5" />
                      <span>
                        {email}
                      </span>
                    </div>
                  ) : null}
                  {phone ? (
                    <div className="flex items-start gap-3 text-pink-100/75 text-sm">
                      <Icon name="phone" className="size-5 text-pink-300 mt-0.5" />
                      <span>
                        {phone}
                      </span>
                    </div>
                  ) : null}
                  {addressLines.length > 0 ? (
                    <div className="flex items-start gap-3 text-pink-100/75 text-sm">
                      <Icon
                        name="location_on"
                        className="size-5 text-pink-300 mt-0.5"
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
                <p className="text-pink-100/75 text-sm">Dane dostępne wkrótce</p>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-pink-100/55 text-xs text-center md:text-left">
            <CurrentYear template={site.legal.copyright} />
          </p>
          <div className="flex items-center gap-6">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="text-pink-100/60 hover:text-marigold transition-colors"
              >
                <span className="text-xs font-bold uppercase tracking-wider">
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
