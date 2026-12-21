import { NavigationMenu } from "radix-ui"

import type { NavItemChild } from "@/lib/content/types"

type Props = {
  editions: NavItemChild[]
  inDropdown?: boolean
  pathname?: string
  onNavigate?: () => void
}

export function ChampionshipArchive({ editions, inDropdown, pathname, onNavigate }: Props) {
  if (!editions.length) return null

  return (
    <div>
      <p className="text-sm font-semibold text-muted-foreground">Poprzednie edycje</p>
      <div className="-mx-2 mt-1 flex flex-wrap gap-1">
        {editions.map(({ label, href }) => {
          const current = pathname === href
          const link = (
            <a
              key={href}
              href={href}
              aria-label={`ICCK ${label}`}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-sm font-bold text-primary tabular-nums hover:bg-secondary active:bg-accent aria-current:bg-primary aria-current:text-primary-foreground"
            >
              {label}
            </a>
          )
          return inDropdown ? (
            <NavigationMenu.Link key={href} asChild active={current}>
              {link}
            </NavigationMenu.Link>
          ) : link
        })}
      </div>
    </div>
  )
}
