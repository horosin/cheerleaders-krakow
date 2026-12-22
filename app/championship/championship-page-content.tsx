import "server-only"

import { ChampionshipView } from "@/components/championship/ChampionshipView"
import { formatDateRange, getChampionshipContentBySlug } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"

export async function renderChampionshipPageBySlug(slug: string) {
  const content = getChampionshipContentBySlug(slug)
  if (!content) return null

  if (content.redirectUrl !== undefined) {
    // GitHub Pages serves static HTML, so the redirect must work without a server.
    return (
      <main className="px-4 py-16 text-center">
        <meta httpEquiv="refresh" content={`0;url=${content.redirectUrl}`} />
        <a className="font-semibold underline" href={content.redirectUrl}>
          {content.redirectUrl}
        </a>
      </main>
    )
  }

  const { pl: plContent, en: enContent } = content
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

  return (
    <main>
      <ChampionshipView
        currentEdition={content.currentEdition}
        archive={content.archive}
        pl={{
          page: {
            ...plContent.page,
            dateLabel: formatDateRange(plContent.page.dateStart, plContent.page.dateEnd, "pl-PL"),
            richTextHtml: plRichTextHtml,
          },
          sections: plSections,
        }}
        en={{
          page: {
            ...enContent.page,
            dateLabel: formatDateRange(enContent.page.dateStart, enContent.page.dateEnd, "en-US"),
            richTextHtml: enRichTextHtml,
          },
          sections: enSections,
        }}
      />
    </main>
  )
}
