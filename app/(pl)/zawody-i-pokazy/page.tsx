import Link from "next/link"
import { ClubGuide } from "@/components/club-guide"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { formatDateRange, getChampionshipOverview, getClubPage } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

const page = getClubPage("zawody-i-pokazy")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function CompetitionsPage() {
  const event = getChampionshipOverview("pl")

  return (
    <ClubGuide page={page} asideFirst aside={event && (
      <>
        <h2 className="eyebrow">{event.label}</h2>
        <p className="mt-2 text-2xl font-bold tracking-tight">
          {formatDateRange(event.dateStart, event.dateEnd, "pl-PL")}
        </p>
        <p className="mt-1 mb-4 leading-relaxed text-muted-foreground">
          {event.location}
          {event.address && <><br />{event.address}</>}
        </p>
        <Button asChild>
          <a href={event.href}>
            {event.infoLabel}
            <Icon name={event.href.startsWith("/") ? "arrow_forward" : "arrow_outward"} />
          </a>
        </Button>
        {event.archive.length > 0 && (
          <div className="mt-4">
            <Link className="text-link" href="/#archiwum-zawodow">
              Archiwum zawodów
              <Icon name="arrow_forward" className="size-4" />
            </Link>
          </div>
        )}
      </>
    )} />
  )
}
