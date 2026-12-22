import { NavigationMenu } from "radix-ui"

import { Icon } from "@/components/icon"
import type { NavItemChild } from "@/lib/content/types"
import { cn } from "@/lib/utils"

const recentYears = 5

type Props = {
  editions: NavItemChild[]
  menu?: "desktop" | "mobile"
  pathname?: string
  language?: "pl" | "en"
  onNavigate?: () => void
}

function ArchiveLink({ menu, ...props }: Pick<Props, "menu"> & React.ComponentProps<"a">) {
  const link = <a {...props} />
  return menu === "desktop" ? (
    <NavigationMenu.Link asChild active={props["aria-current"] === "page"}>
      {link}
    </NavigationMenu.Link>
  ) : link
}

export function ChampionshipArchive({ editions, menu, pathname, language, onNavigate }: Props) {
  if (!editions.length) return null

  const years = menu ? editions.slice(0, recentYears) : editions
  const onArchivePage = editions.some(({ href, englishUrl }) => href === pathname || (pathname && englishUrl === pathname))
  const bilingual = menu || !language

  return (
    <div className={cn(!menu && "mx-auto w-full max-w-sm")}>
      <p className="text-sm font-semibold text-muted-foreground">
        {(bilingual || language === "pl") && <span lang="pl">Poprzednie edycje</span>}
        {bilingual && <span aria-hidden="true"> / </span>}
        {(bilingual || language === "en") && <span lang="en">Past editions</span>}
      </p>
      <div className={cn("-mx-2 mt-1 grid grid-cols-5 gap-1", menu && "max-w-68")}>
        {years.map(({ label, href, englishUrl }) => {
          const url = language === "en" && englishUrl ? englishUrl : href
          const current = pathname === url
          return (
            <ArchiveLink
              key={href}
              menu={menu}
              href={url}
              aria-label={`ICCK ${label}`}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "flex min-h-11 min-w-11 items-center justify-center rounded-lg text-sm font-bold tabular-nums",
                current ? "bg-primary text-primary-foreground" : "text-primary hover:bg-secondary active:bg-accent"
              )}
            >
              {label}
            </ArchiveLink>
          )
        })}
      </div>
      {menu && editions.length > recentYears && (
        <ArchiveLink
          menu={menu}
          href={onArchivePage ? "#archiwum-zawodow" : "/#archiwum-zawodow"}
          onClick={onNavigate}
          className="text-link text-sm"
        >
          <span>Całe archiwum / <span lang="en">Full archive</span></span>
          <Icon name="arrow_forward" className="size-4" />
        </ArchiveLink>
      )}
    </div>
  )
}
