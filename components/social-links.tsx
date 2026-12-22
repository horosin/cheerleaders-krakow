import { Icon } from "@/components/icon"
import type { SiteConfig } from "@/lib/content/types"

export function SocialLinks({ socials }: Pick<SiteConfig, "socials">) {
  if (!socials?.length) return null
  return (
    <div className="-ml-2.5 flex flex-wrap items-center">
      {socials.map(({ label, href }) => {
        const name = label.trim().toLowerCase()
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full hover:bg-background-soft hover:text-primary active:bg-secondary"
          >
            <Icon name={name === "tiktok" ? "music_note" : name} className="size-[18px]" />
          </a>
        )
      })}
    </div>
  )
}
