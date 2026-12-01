import "server-only"

import { ChampionshipView } from "@/components/championship/ChampionshipView"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata, siteUrl } from "@/lib/seo"
import { getChampionshipContentBySlug, getChampionshipNavItems } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"

export function championshipMetadata(slug: string | null, path: string) {
  const event = slug && getChampionshipContentBySlug(slug, "pl")
  if (!event) return {}
  return pageMetadata({
    title: `${event.page.title} ${event.page.dateStart.slice(0, 4)}`.trim(),
    description: event.page.subtitle || event.page.sidebarHelp?.description,
    path,
  })
}

export async function renderChampionshipPageBySlug(slug: string, isIndex = false) {
  const plContent = getChampionshipContentBySlug(slug, "pl")
  const enContent = getChampionshipContentBySlug(slug, "en")

  if (!plContent || !enContent) {
    return null
  }

  const plRichTextHtml = plContent.page.richText
    ? await renderMarkdown(plContent.page.richText)
    : ""
  const enRichTextHtml = enContent.page.richText
    ? await renderMarkdown(enContent.page.richText)
    : ""

  const plSections = await Promise.all(
    plContent.sections.map(async (section) => ({
      ...section,
      bodyHtml: await renderMarkdown(section.body),
    }))
  )

  const enSections = await Promise.all(
    enContent.sections.map(async (section) => ({
      ...section,
      bodyHtml: await renderMarkdown(section.body),
    }))
  )

  const venue = plContent.sections.find((section) => section.id === "venue")
  const archive = getChampionshipNavItems().map((entry, index) => ({
    href: index === 0 ? "/championship/" : entry.href,
    label: entry.year ? String(entry.year) : entry.slug,
    current: entry.slug === slug,
  }))
  const event = plContent.page
  const path = isIndex || archive[0]?.current ? "/championship/" : `/${slug}/`
  return (
    <main>
      {event.dateStart && venue?.address && slug !== "championship-2023" && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Event",
          "@id": `${siteUrl}/${slug}/#wydarzenie`,
          name: event.title,
          startDate: event.dateStart,
          endDate: event.dateEnd || undefined,
          description: event.subtitle || undefined,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: venue.address.split(",")[0], address: venue.address },
          url: `${siteUrl}${path}`,
        }} />
      )}
      <ChampionshipView
        archive={archive}
        pl={{
          page: {
            ...plContent.page,
            richTextHtml: plRichTextHtml,
          },
          sections: plSections,
        }}
        en={{
          page: {
            ...enContent.page,
            richTextHtml: enRichTextHtml,
          },
          sections: enSections,
        }}
      />
    </main>
  )
}
