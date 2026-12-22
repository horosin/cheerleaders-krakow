import { NavigationMenu } from "radix-ui"

import { Icon } from "@/components/icon"
import type { NavItemChild } from "@/lib/content/types"
import { routes, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const recentYears = 5

type Props = {
  editions: NavItemChild[]
  menu?: "desktop" | "mobile"
  pathname?: string
  language: Locale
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
  const onArchivePage = editions.some(({ href }) => href === pathname)

  return (
    <div className={cn(!menu && "mx-auto w-full max-w-sm")}>
      <p className="text-sm font-semibold text-muted-foreground">
        {language === "pl" ? "Poprzednie edycje" : "Past editions"}
      </p>
      <div className={cn("-mx-2 mt-1 grid grid-cols-5 gap-1", menu && "max-w-68")}>
        {years.map(({ label, href }) => {
          const current = pathname === href
          return (
            <ArchiveLink
              key={href}
              menu={menu}
              href={href}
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
          href={onArchivePage ? "#archiwum-zawodow" : `${routes.home[language]}#archiwum-zawodow`}
          onClick={onNavigate}
          className="text-link text-sm"
        >
          {language === "pl" ? "Całe archiwum" : "Full archive"}
          <Icon name="arrow_forward" className="size-4" />
        </ArchiveLink>
      )}
    </div>
  )
}
