import "server-only"

import { ChampionshipView } from "@/components/championship/ChampionshipView"
import { formatDateRange, getChampionshipContentBySlug } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"

export async function renderChampionshipPageBySlug(slug: string, lang: "pl" | "en" = "pl") {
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

  const { page, sections } = content[lang]
  const other = content[lang === "pl" ? "en" : "pl"].page
  const richTextHtml = page.richText ? await renderMarkdown(page.richText) : ""
  const renderedSections = await Promise.all(
    sections.map(async (section) => ({
      ...section,
      bodyHtml: section.body ? await renderMarkdown(section.body) : "",
    }))
  )

  return (
    <main>
      <ChampionshipView
        lang={lang}
        slug={slug}
        currentEdition={content.currentEdition}
        archive={content.archive}
        page={{
          ...page,
          videoUrl: page.videoUrl ?? other.videoUrl,
          dateLabel: formatDateRange(page.dateStart, page.dateEnd, lang === "pl" ? "pl-PL" : "en-US"),
          richTextHtml,
        }}
        sections={renderedSections}
      />
    </main>
  )
}
