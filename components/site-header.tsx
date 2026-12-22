"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { NavigationMenu } from "radix-ui"
import { Globe2, X } from "lucide-react"

import { ChampionshipArchive } from "@/components/championship/ChampionshipArchive"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import type { NavItem, SiteConfig } from "@/lib/content/types"
import { polishOnly, routes, translatedPaths, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

function NavLabel({ item, compact = false }: { item: NavItem; compact?: boolean }) {
  return (
    <>
      <span lang={item.autoChildren === "championship" ? "en" : undefined}>
        {compact && <span className="min-[380px]:hidden">ICCK </span>}
        <span className={compact ? "max-[380px]:sr-only" : undefined}>{item.label}</span>
        {item.year && <span className={compact ? "max-[468px]:sr-only" : undefined}> {item.year}</span>}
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

function SocialLinks({ site }: { site: SiteConfig }) {
  if (!site.socials?.length) return null
  return (
    <div className="flex items-center">
      {site.socials.map(({ label, href }) => {
        const name = label.trim().toLowerCase()
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full text-muted-foreground hover:bg-background-soft hover:text-primary"
          >
            <Icon name={name === "tiktok" ? "music_note" : name} className="size-[18px]" />
          </a>
        )
      })}
    </div>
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
      className="sticky top-0 z-50 bg-white shadow-[0_1px_0_var(--border)]"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          closeMenu()
        }
      }}
    >
      <div className="mx-auto flex h-(--header-height) max-w-[1424px] items-center justify-between gap-2 px-(--gutter)">
        <Link
          href={routes.home[lang]}
          onClick={closeMenu}
          className="relative z-10 flex h-full w-[min(36vw,10.25rem)] shrink-0 items-center lg:w-51"
        >
          {site.logo ? (
            <img
              src={site.logo}
              alt={site.title}
              width={204}
              height={114}
              className="pointer-events-none absolute -top-1.5 aspect-[767/430] w-full object-contain min-[360px]:-top-2.5 lg:-top-3.5"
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
          <NavigationMenu.List className="flex items-center gap-[clamp(1rem,1.5vw,2rem)]">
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
                    active && "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary"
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
                              className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 font-medium whitespace-normal hover:bg-background-soft hover:text-primary aria-current:text-primary"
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
          <div className="hidden min-[1392px]:block">
            <SocialLinks site={site} />
          </div>
          {competition?.href && (
            <Button asChild className="gap-1 px-2 text-xs min-[410px]:px-3 min-[410px]:text-[13px] sm:px-6 sm:text-sm min-[1152px]:hidden">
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
            className="-mr-2 min-[1152px]:hidden"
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
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto bg-white px-(--gutter) py-6 shadow-(--shadow-menu) min-[1152px]:hidden"
      >
        {nav.map((item, index) => (
          <div key={item.label} className="border-b py-1 last:mb-2">
            <div className="flex flex-wrap items-center justify-between gap-x-3">
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex min-h-11 grow items-center gap-2 font-bold aria-current:text-primary"
                  onClick={closeMenu}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <NavLabel item={item} />
                </Link>
              ) : (
                <p className="py-2 font-bold">{item.label}</p>
              )}
              {index === 0 && competition && site.cta && (
                <a className="text-link text-sm" href={site.cta.href} onClick={closeMenu}>
                  {site.cta.label}
                  <Icon name="arrow_forward" className="size-4" />
                </a>
              )}
            </div>
            {item.children?.map(({ href, label, lang: linkLang }) => (
              <Link
                key={href}
                href={href}
                lang={linkLang}
                hrefLang={polishOnly(href) ? "pl" : linkLang}
                className="flex min-h-11 items-center gap-2 pl-4 text-sm text-muted-foreground hover:text-primary aria-current:text-primary"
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
          </div>
        ))}
        <SocialLinks site={site} />
      </nav>
    </header>
  )
}
