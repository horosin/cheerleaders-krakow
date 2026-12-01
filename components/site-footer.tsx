import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { SiteConfig } from "@/lib/content/types"
import { CurrentYear } from "@/components/current-year"

export function SiteFooter({ site, analytics }: { site: SiteConfig; analytics: React.ReactNode }) {
  const { email, phone, addressLines } = site.contact ?? {}
  return (
    <footer className="club-footer" id="kontakt">
      <div className="club-wrap">
        <div className="club-footer-grid">
          <div className="club-footer-brand">
            <Link prefetch={false} href="/" className="club-footer-name">{site.title}</Link>
            {site.tagline && <p>{site.tagline}</p>}
          </div>
          <div>
            <h2>Kontakt</h2>
            <address>
              {email && <a href={`mailto:${email}`}>{email}</a>}
              {phone && <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>}
              {addressLines?.map((line) => <span key={line}>{line}</span>)}
            </address>
            <Link prefetch={false} href="/kontakt/">Wszystkie dane kontaktowe <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          {site.footerColumns?.filter((column) => column.links?.length).map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              {column.links?.map((link) => <Link prefetch={false} key={link.href} href={link.href}>{link.label}</Link>)}
            </div>
          ))}
        </div>
        {analytics}
        <div className="club-footer-bottom">
          <p><CurrentYear template={site.legal.copyright} /></p>
          <div>{site.socials?.map((social) => <a key={social.href} href={social.href}>{social.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}</div>
        </div>
      </div>
    </footer>
  )
}
