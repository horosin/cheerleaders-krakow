import { notFound } from "next/navigation"

import { ChampionshipView } from "@/components/championship/ChampionshipView"
import {
  formatDateRange,
  getChampionshipContentBySlug,
  getChampionshipSlugs,
  getLatestChampionshipSlug,
} from "@/lib/content"
import { championshipPaths, dateLocales, type Locale } from "@/lib/i18n"
import { renderMarkdown, splitSectionHeading } from "@/lib/markdown"
import { alternates } from "@/lib/site-url"

export function getChampionshipParams() {
  return getChampionshipSlugs().map((slug) => ({ slug }))
}

export function getChampionshipMetadata(lang: Locale, slug = getLatestChampionshipSlug()) {
  if (!slug) return {}
  const content = getChampionshipContentBySlug(slug, lang)
  if (!content || content.redirectUrl !== undefined) return {}

  const { title, subtitle } = content.page
  const archiveDescription = lang === "en"
    ? "Competition report and original materials from the Cheerleaders Kraków archive."
    : "Relacja z zawodów i materiały z archiwum Cheerleaders Kraków."
  return {
    title: [title, subtitle, "Cheerleaders Kraków"].filter(Boolean).join(" | "),
    description: content.currentEdition
      ? [subtitle, archiveDescription].filter(Boolean).join(". ")
      : [title, subtitle].filter(Boolean).join(". "),
    alternates: alternates(championshipPaths(slug), lang),
  }
}

export function LatestChampionshipPage({ lang }: { lang: Locale }) {
  const slug = getLatestChampionshipSlug()
  if (!slug) notFound()
  return <ChampionshipYearPage slug={slug} lang={lang} />
}

export async function ChampionshipYearPage({ slug, lang }: { slug: string; lang: Locale }) {
  const content = getChampionshipContentBySlug(slug, lang)
  if (!content) notFound()

  if (content.redirectUrl !== undefined) {
    // GitHub Pages serves static HTML, so the redirect must work without a server.
    return (
      <main className="px-4 py-16 text-center">
        <meta httpEquiv="refresh" content={`0;url=${content.redirectUrl}`} />
        <a className="text-link" href={content.redirectUrl}>
          {content.redirectUrl}
        </a>
      </main>
    )
  }

  const { page, sections } = content
  const { title: richTextTitle, body } = splitSectionHeading(page.richText)
  const richTextHtml = body ? await renderMarkdown(body) : ""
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
        currentEdition={content.currentEdition}
        archive={content.archive}
        page={{
          ...page,
          dateLabel: page.dateStart
            ? formatDateRange(page.dateStart, page.dateEnd, dateLocales[lang])
            : "",
          richTextTitle,
          richTextHtml,
        }}
        sections={renderedSections}
      />
    </main>
  )
}
