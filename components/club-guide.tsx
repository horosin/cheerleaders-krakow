import { Icon } from "@/components/icon"
import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { getSiteConfig, type getClubPage } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { cn } from "@/lib/utils"

type GuideProps = {
  page: ReturnType<typeof getClubPage>
  children?: React.ReactNode
  aside?: React.ReactNode
  asideFirst?: boolean
  asideRequiresScript?: boolean
}

export async function ClubGuide({ page, children, aside, asideFirst, asideRequiresScript }: GuideProps) {
  const html = await renderMarkdown(page.body, { article: true })
  return (
    <main>
      <BreadcrumbData lang="pl" title={page.title} />
      <PageIntro compact title={page.title} description={page.description} />
      <div className={cn(
        "site-wrap max-w-6xl py-9 lg:py-14",
        aside && "grid items-start gap-8 lg:grid-cols-[minmax(0,42rem)_minmax(20rem,1fr)] lg:gap-14 xl:gap-20",
        asideRequiresScript && "[@media(scripting:none)]:block"
      )}>
        <div className="reading mx-auto w-full min-w-0 py-0!">
          {children}
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        {aside && (
          <aside className={cn(
            "mx-auto w-full min-w-0 max-w-(--reading-width) border-t-2 border-primary pt-5",
            asideFirst && "max-lg:-order-1",
            asideRequiresScript && "[@media(scripting:none)]:hidden"
          )}>
            {aside}
          </aside>
        )}
      </div>
    </main>
  )
}

export function TrainingVenue() {
  const { trainingVenue, mapUrl } = getSiteConfig("pl").contact
  if (!trainingVenue) return null

  return (
    <div>
      <h2 className="eyebrow mb-2">Miejsce treningów</h2>
      <p className="text-xl leading-snug font-bold tracking-tight text-balance">{trainingVenue.name}</p>
      <p className="mt-1 mb-4 text-muted-foreground">{trainingVenue.address}</p>
      {mapUrl && (
        <Button asChild>
          <a href={mapUrl}>
            Pokaż na mapie
            <Icon name="arrow_outward" />
          </a>
        </Button>
      )}
    </div>
  )
}
