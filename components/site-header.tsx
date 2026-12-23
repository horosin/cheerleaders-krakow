"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { NavigationMenu } from "radix-ui"
import { Globe2, X } from "lucide-react"

import { ChampionshipArchive } from "@/components/championship/ChampionshipArchive"
import { Icon } from "@/components/icon"
import { SocialLinks } from "@/components/social-links"
import { Button } from "@/components/ui/button"
import type { NavItem, SiteConfig } from "@/lib/content/types"
import { polishOnly, routes, translatedPaths, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

function NavLabel({ item, compact = false }: { item: NavItem; compact?: boolean }) {
  return (
    <>
      <span lang={item.autoChildren === "championship" ? "en" : undefined}>
        {compact && <span aria-hidden="true" className="sm:hidden">ICCK</span>}
        <span className={compact ? "max-sm:sr-only" : undefined}>{item.label}</span>
        {item.year && <span className={compact ? "max-[360px]:sr-only" : undefined}> {item.year}</span>}
      </span>
      {item.href?.startsWith("https://") && <Icon name="arrow_outward" className="size-4" />}
      {item.badge && (
        <span className="rounded-full bg-secondary px-2 py-1 text-[10px] leading-none font-bold tracking-wider text-primary uppercase">
          {item.badge}
        </span>
      )}
    </>
  )
}

function LanguageSwitch({ lang, pathname }: { lang: Locale; pathname: string }) {
  const { slug } = useParams<{ slug?: string }>()
  const target = lang === "pl" ? "en" : "pl"
  const paths = translatedPaths(pathname, lang, slug)
  const label = target === "pl" ? "Polski" : paths ? "English" : "English homepage"
  return (
    <a
      href={(paths ?? routes.home)[target]}
      lang={target}
      hrefLang={target}
      aria-label={`${target.toUpperCase()} (${label})`}
      title={label}
      onClick={(event) => {
        // Keep the section when switching from a team, contact or archive link.
        if (paths) event.currentTarget.hash = window.location.hash
      }}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-1 text-sm font-bold hover:bg-background-soft hover:text-primary active:bg-secondary sm:px-3"
    >
      <Globe2 className="size-4 max-[480px]:hidden" aria-hidden="true" />
      <span className="max-[480px]:grid max-[480px]:size-8 max-[480px]:place-items-center max-[480px]:rounded-full max-[480px]:bg-background-soft max-[480px]:text-xs max-[480px]:text-primary">
        {target.toUpperCase()}
      </span>
    </a>
  )
}

export function SiteHeader({ site, lang }: { site: SiteConfig; lang: Locale }) {
  const pathname = usePathname()
  const { nav } = site
  const mainNavigation = lang === "pl" ? "Nawigacja główna" : "Main navigation"
  const openMenu = lang === "pl" ? "Otwórz menu" : "Open menu"
  const closeMenuLabel = lang === "pl" ? "Zamknij menu" : "Close menu"
  const competition = nav.find((item) => item.autoChildren === "championship" && item.href)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [desktopMenu, setDesktopMenu] = React.useState("")
  const dismissedMenu = React.useRef<string | null>(null)
  const header = React.useRef<HTMLElement>(null)
  const toggle = React.useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)

  React.useEffect(() => {
    if (!menuOpen) return

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function dismissEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }

    document.addEventListener("pointerdown", dismissOutside)
    document.addEventListener("keydown", dismissEscape)
    return () => {
      document.removeEventListener("pointerdown", dismissOutside)
      document.removeEventListener("keydown", dismissEscape)
    }
  }, [menuOpen])

  const isActive = (href?: string, exact = false) => {
    if (!href?.startsWith("/") || href.includes("#")) return false
    const path = href.replace(/\/$/, "")
    if (pathname.replace(/\/$/, "") === path) return true
    return !exact && href !== routes.home[lang] && pathname.startsWith(path + "/")
  }

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 bg-white"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          closeMenu()
        }
      }}
    >
      <div className="site-wrap flex h-(--header-height) items-center justify-between gap-2 max-sm:w-[calc(100%-1.75rem)]">
        <Link
          href={routes.home[lang]}
          onClick={closeMenu}
          className="relative z-10 flex h-full w-[min(33vw,8.75rem)] items-center lg:w-44"
        >
          {site.logo ? (
            <img
              src={site.logo}
              alt={site.title}
              width={204}
              height={114}
              className="pointer-events-none absolute aspect-[767/430] w-full object-contain"
            />
          ) : (
            <span className="text-xl font-extrabold tracking-tight">{site.title}</span>
          )}
        </Link>

        <NavigationMenu.Root
          aria-label={mainNavigation}
          className="hidden min-[1152px]:block"
          skipDelayDuration={0}
          value={desktopMenu}
          onValueChange={(value) => {
            // A delayed hover can arrive after a quick click followed by Escape.
            if (value !== dismissedMenu.current) setDesktopMenu(value)
          }}
        >
          <NavigationMenu.List className="flex items-center gap-3 min-[1216px]:gap-5 xl:gap-7">
            {nav.map((item, index) => {
              const menuId = `item-${index}`
              const allowOpen = () => {
                if (dismissedMenu.current === menuId) dismissedMenu.current = null
              }
              const active = isActive(item.href) || item.children?.some((child) => isActive(child.href))
                || item.archive?.some((child) => isActive(child.href))
              return (
                <NavigationMenu.Item
                  key={item.label}
                  value={menuId}
                  className={cn(
                    "relative flex items-center text-sm font-semibold whitespace-nowrap",
                    active && "text-primary"
                  )}
                >
                  {item.href && (
                    <NavigationMenu.Link asChild active={isActive(item.href)}>
                      <Link href={item.href} className="flex min-h-11 items-center gap-2 hover:text-primary">
                        <NavLabel item={item} />
                      </Link>
                    </NavigationMenu.Link>
                  )}
                  {(!!item.children?.length || !!item.archive?.length) && (
                    <>
                      <NavigationMenu.Trigger
                        onPointerEnter={allowOpen}
                        onClick={allowOpen}
                        className={cn(
                          "group flex min-h-11 items-center gap-1 hover:text-primary data-[state=open]:text-primary",
                          item.href && "min-w-11 justify-center"
                        )}
                        aria-label={item.href ? `${lang === "pl" ? "Rozwiń menu" : "Expand menu"} ${item.label}${item.year ? ` ${item.year}` : ""}` : undefined}
                      >
                        {!item.href && <NavLabel item={item} />}
                        <Icon
                          name="expand_more"
                          className="size-4 transition-transform group-data-[state=open]:rotate-180"
                        />
                      </NavigationMenu.Trigger>
                      <NavigationMenu.Content
                        onEscapeKeyDown={() => { dismissedMenu.current = menuId }}
                        className={cn(
                          "absolute top-full -left-4 w-64 rounded-xl border bg-white p-2 text-foreground shadow-(--shadow-menu)",
                          "max-h-[calc(100dvh-var(--header-height))] overflow-y-auto",
                          item.archive && "w-80"
                        )}
                      >
                        {item.children?.map(({ label, href, lang: linkLang }) => (
                          <NavigationMenu.Link key={href} asChild active={isActive(href, true)}>
                            <Link
                              href={href}
                              lang={linkLang}
                              hrefLang={polishOnly(href) ? "pl" : linkLang}
                              className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 font-medium whitespace-normal hover:bg-background-soft hover:text-primary aria-[current=page]:text-primary"
                            >
                              {label}
                              {href.startsWith("https://") && <Icon name="arrow_outward" className="size-4" />}
                            </Link>
                          </NavigationMenu.Link>
                        ))}
                        {!!item.archive?.length && (
                          <div className="mt-1 border-t px-3 pt-3">
                            <ChampionshipArchive editions={item.archive} pathname={pathname} language={lang} menu="desktop" />
                          </div>
                        )}
                      </NavigationMenu.Content>
                    </>
                  )}
                </NavigationMenu.Item>
              )
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="flex items-center gap-0 sm:gap-2 xl:gap-3">
          {competition?.href && (
            <Button asChild className="gap-1 px-3 text-xs min-[410px]:px-4 min-[410px]:text-[13px] sm:px-6 sm:text-sm min-[1152px]:hidden">
              <Link href={competition.href} onClick={closeMenu}>
                <NavLabel item={competition} compact />
              </Link>
            </Button>
          )}
          <LanguageSwitch lang={lang} pathname={pathname} />
          {site.cta && (
            <Button
              asChild
              className={cn(
                "px-2.5 text-xs min-[360px]:px-4 min-[360px]:text-[13px] sm:px-6 sm:text-sm",
                competition && "hidden min-[1152px]:inline-flex"
              )}
            >
              <Link href={site.cta.href} onClick={closeMenu}>
                {site.cta.label}
              </Link>
            </Button>
          )}
          <Button
            ref={toggle}
            size="icon"
            variant="ghost"
            className="min-[1152px]:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? closeMenuLabel : openMenu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="size-6" /> : <Icon name="menu" className="size-6" />}
          </Button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        hidden={!menuOpen}
        aria-label={mainNavigation}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain border-t bg-white px-(--gutter) pt-3 pb-5 shadow-(--shadow-menu) min-[1152px]:hidden"
      >
        {nav.map(item => {
          const nested = !!item.children?.length || !!item.archive?.length
          const current = item.children?.some(child => isActive(child.href)) ||
            item.archive?.some(child => isActive(child.href))
          return (
            <div key={item.label} className="relative border-b py-1">
              {item.href && (
                <Link
                  href={item.href}
                  className={cn(
                    "flex min-h-12 items-center gap-2 font-bold hover:text-primary aria-[current=page]:text-primary",
                    nested && "mr-14",
                    current && "text-primary"
                  )}
                  onClick={closeMenu}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <NavLabel item={item} />
                </Link>
              )}
              {nested && (
                <details key={String(menuOpen)} className="group" open={menuOpen && current}>
                  <summary
                    className={cn(
                      "flex min-h-12 cursor-pointer list-none items-center justify-between font-bold hover:text-primary [&::-webkit-details-marker]:hidden",
                      item.href ? "absolute top-1 right-0 w-12 justify-center" : "pr-3.5",
                      current && "text-primary"
                    )}
                  >
                    <span className={item.href ? "sr-only" : undefined}>{item.label}</span>
                    <Icon name="expand_more" className="size-5 transition-transform group-open:rotate-180" />
                  </summary>
                  {item.children?.map(({ href, label, lang: linkLang }) => (
                    <Link
                      key={href}
                      href={href}
                      lang={linkLang}
                      hrefLang={polishOnly(href) ? "pl" : linkLang}
                      className="flex min-h-11 items-center gap-2 pl-4 text-sm font-medium text-muted-foreground hover:text-primary aria-[current=page]:text-primary"
                      onClick={closeMenu}
                      aria-current={isActive(href, true) ? "page" : undefined}
                    >
                      {label}
                      {href.startsWith("https://") && <Icon name="arrow_outward" className="size-4" />}
                    </Link>
                  ))}
                  {!!item.archive?.length && (
                    <div className="pt-2 pl-4">
                      <ChampionshipArchive editions={item.archive} pathname={pathname} language={lang} menu="mobile" onNavigate={closeMenu} />
                    </div>
                  )}
                </details>
              )}
            </div>
          )
        })}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
          <SocialLinks socials={site.socials} />
          {competition && site.cta && (
            <Button asChild>
              <a href={site.cta.href} onClick={closeMenu}>{site.cta.label}</a>
            </Button>
          )}
        </div>
      </nav>
    </header>
  )
}
