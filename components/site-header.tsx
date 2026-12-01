"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react"
import type { NavItem, SiteConfig } from "@/lib/content/types"

function NavLink({ item, pathname, onClick }: { item: NavItem; pathname: string; onClick: React.MouseEventHandler<HTMLAnchorElement> }) {
  if (!item.href) return null
  const destination = item.href.replace(/\/$/, "") || "/"
  const current = pathname === destination
  const active = current || (destination !== "/" && pathname.startsWith(destination + "/"))
  return (
    <Link href={item.href} onClick={onClick} prefetch={false} aria-current={current ? "page" : undefined} data-active={active}>
      {item.label}{item.badge && <small>{item.badge}</small>}
    </Link>
  )
}

export function SiteHeader({ site }: { site: Pick<SiteConfig, "title" | "nav" | "cta"> }) {
  const pathname = (usePathname() ?? "").replace(/\/$/, "") || "/"
  const ctaCurrent = site.cta?.href.replace(/\/$/, "") === pathname
  const closeMenus = (event: React.MouseEvent | React.KeyboardEvent) => {
    const header = event.currentTarget.closest("header")
    header?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => {
      if (event.type === "keydown" && details.contains(document.activeElement)) {
        details.querySelector("summary")?.focus()
      }
      details.open = false
    })
  }
  return (
    <header className="club-header" onKeyDown={(event) => {
      if (event.key === "Escape") closeMenus(event)
    }}>
      <a className="club-skip" href="#tresc">Przejdź do treści</a>
      <div className="club-wrap club-header-inner">
        <Link prefetch={false} href="/" className="club-wordmark" onClick={closeMenus}>
          <span className="club-mark" aria-hidden="true" />
          <span>{site.title}</span>
        </Link>
        <div className="club-nav-desktop">
          <nav aria-label="Nawigacja główna">
            {site.nav.filter((item) => item.href !== "/").map((item) => item.children?.length ? (
              <div className="club-nav-group" key={item.label}>
                {item.href && <NavLink item={item} pathname={pathname} onClick={closeMenus} />}
                <details>
                  <summary aria-label={item.href ? `Podstrony: ${item.label}` : undefined}>
                    {!item.href && item.label}<ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <div className="club-nav-panel">
                    {item.children.map((child) => (
                      <NavLink key={child.href} item={child} pathname={pathname} onClick={closeMenus} />
                    ))}
                  </div>
                </details>
              </div>
            ) : <NavLink key={item.label} item={item} pathname={pathname} onClick={closeMenus} />)}
          </nav>
        </div>
        <div className="club-header-actions">
          {site.cta && <Link prefetch={false} className="club-header-cta" data-current={ctaCurrent} href={site.cta.href} onClick={closeMenus}>
            {site.cta.label}<ArrowUpRight size={16} aria-hidden="true" />
          </Link>}
          <details className="club-mobile-menu">
            <summary><Menu size={23} aria-hidden="true" /><span className="sr-only">Menu</span></summary>
            <nav aria-label="Nawigacja główna" className="club-nav-panel">
              {site.nav.map((item) => (
                <div key={item.label}>
                  <NavLink item={item} pathname={pathname} onClick={closeMenus} />
                  {item.children?.length ? (
                    <details>
                      <summary>{item.href ? `Podstrony: ${item.label}` : item.label}<ChevronDown size={14} aria-hidden="true" /></summary>
                      {item.children.map((child) => <Link key={child.href} prefetch={false} href={child.href} onClick={closeMenus}>{child.label}</Link>)}
                    </details>
                  ) : null}
                </div>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
