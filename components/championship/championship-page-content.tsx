import { notFound } from "next/navigation"

import { ChampionshipView } from "@/components/championship/ChampionshipView"
import { BreadcrumbData } from "@/components/structured-data"
import {
  formatDateRange,
  getChampionshipContentBySlug,
  getChampionshipSlugs,
  getLatestChampionshipSlug,
} from "@/lib/content"
import { championshipPaths, dateLocales, type Locale } from "@/lib/i18n"
import { markdownSummary, renderMarkdown, splitSectionHeading } from "@/lib/markdown"
import { pageMetadata } from "@/lib/site-url"

export function getChampionshipParams() {
  return getChampionshipSlugs().map((slug) => ({ slug }))
}

export function getChampionshipMetadata(lang: Locale, slug = getLatestChampionshipSlug()) {
  if (!slug) return {}
  const content = getChampionshipContentBySlug(slug, lang)
  if (!content) return {}
  if (content.redirectUrl !== undefined) {
    return {
      title: [content.title, content.subtitle].filter(Boolean).join(" | "),
      alternates: { canonical: content.redirectUrl },
      robots: { index: false, follow: true },
    }
  }

  const { title, subtitle, dateStart, eyebrow } = content.page
  const paths = championshipPaths(slug)
  const intro = content.sections.find(section => section.id === "description")?.body
  // Distinguish editions in short previews. The early local competitions predate ICCK.
  const year = dateStart?.slice(0, 4)
  const edition = year && eyebrow?.includes("ICCK")
    ? `ICCK ${year} | ${title}`
    : [title, year || subtitle].filter(Boolean).join(" ")
  return pageMetadata({
    lang,
    path: content.bilingual ? paths : paths[lang],
    title: edition,
    includeSiteName: false,
    description: markdownSummary(intro) || [title, subtitle].filter(Boolean).join(". "),
  })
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
          {content.title}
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
      <BreadcrumbData lang={lang} title={[page.title, page.subtitle].filter(Boolean).join(", ")} />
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
