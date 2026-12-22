import "server-only"

import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type {
  BrandPage,
  ChampionshipPage,
  ChampionshipSection,
  FundingGrant,
  FundingIndex,
  HomePage,
  NewsIndex,
  NewsPost,
  SimplePage,
  SiteConfig,
  VideoEntry,
  VideoIndex,
} from "@/lib/content/types"
import { formatDateLong, formatDateRange, formatDateShort } from "./date"

const contentRoot = path.join(process.cwd(), "content")

function readMarkdownFile<T>(filePath: string) {
  const raw = fs.readFileSync(filePath, "utf-8")
  const parsed = matter(raw)
  return {
    data: parsed.data as T,
    content: parsed.content.trim(),
  }
}

function getMarkdownFiles(dirPath: string) {
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".md"))
}

type SimplePageFrontmatter = {
  slug?: string
  title: string
  navLabel?: string
  order?: number
}

type FixedChampionshipSections = {
  description?: Omit<ChampionshipSection, "id">
  files?: Omit<ChampionshipSection, "id">
  venue?: Omit<ChampionshipSection, "id">
}

type ChampionshipLocalizedContent = ChampionshipPage & {
  sections?: ChampionshipSection[] | FixedChampionshipSections
}

type ChampionshipRecord = Record<"pl" | "en", ChampionshipLocalizedContent> & {
  redirectUrl?: string
  registrationUrl?: string
  englishUrl?: string
  englishRegistrationUrl?: string
}

type ChampionshipFileEntry = {
  slug: string
  year: number | null
  dateStart: string
  data: ChampionshipRecord
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function getSimplePageSlug(file: string, data: SimplePageFrontmatter) {
  return data.slug?.trim() || file.replace(/\.md$/, "") || slugify(data.title)
}

function getSimplePageEntries(dirName: string): SimplePage[] {
  const dirPath = path.join(contentRoot, dirName)
  if (!fs.existsSync(dirPath)) return []

  return getMarkdownFiles(dirPath).map((file) => {
    const { data, content } = readMarkdownFile<SimplePageFrontmatter>(
      path.join(dirPath, file)
    )

    return {
      slug: getSimplePageSlug(file, data),
      title: data.title,
      navLabel: data.navLabel,
      order: data.order,
      body: content,
    }
  })
}

function getSimplePages(dirName: string): SimplePage[] {
  return getSimplePageEntries(dirName)
    .sort((a, b) => {
      const orderA = a.order ?? 999
      const orderB = b.order ?? 999
      if (orderA !== orderB) return orderA - orderB
      return a.title.localeCompare(b.title)
    })
}

function getSimplePageBySlug(dirName: string, slug: string): SimplePage | null {
  return getSimplePageEntries(dirName).find((page) => page.slug === slug) ?? null
}

function getYearFromSlug(slug: string): number | null {
  const match = slug.match(/(\d{4})(?!.*\d)/)
  if (!match?.[1]) return null
  return Number(match[1])
}

function normalizeChampionshipContent(localized: ChampionshipLocalizedContent) {
  const { sections, ...page } = localized
  const fixedOrder = ["description", "files", "venue"] as const
  const normalizedSections = Array.isArray(sections)
    ? (fixedOrder
        .map((id) => sections.find((section) => section.id === id) ?? null)
        .filter(Boolean) as ChampionshipSection[])
    : (fixedOrder
        .map((id) => {
          const section = sections?.[id]
          return section ? { id, ...section } : null
        })
        .filter(Boolean) as ChampionshipSection[])

  return {
    page: {
      ...page,
      documentTitle: `${page.title} | ${page.subtitle} | Cheerleaders Kraków`,
      videoUrl: page.videoUrl?.trim() || undefined,
      richText: page.richText?.trim() || undefined,
    },
    sections: normalizedSections,
  }
}

function getChampionshipEntries(): ChampionshipFileEntry[] {
  const dirPath = path.join(contentRoot, "championship")
  if (!fs.existsSync(dirPath)) return []

  return getMarkdownFiles(dirPath)
    .map((file) => {
      const slug = file.replace(/\.md$/, "")
      const { data } = readMarkdownFile<ChampionshipRecord>(
        path.join(dirPath, file)
      )
      for (const field of ["redirectUrl", "registrationUrl", "englishUrl", "englishRegistrationUrl"] as const) {
        const href = data[field]
        if (!href) continue
        const url = new URL(href)
        if (url.protocol !== "https:") {
          throw new Error(`Championship links must use HTTPS in ${file}`)
        }
        data[field] = url.href
      }
      // Pages CMS can save unquoted dates, which gray-matter parses as Date objects.
      for (const page of [data.pl, data.en]) {
        if (!page) continue
        for (const key of ["dateStart", "dateEnd"] as const) {
          const value: unknown = page[key]
          if (value instanceof Date) page[key] = value.toISOString().slice(0, 10)
        }
      }
      const parsedYearFromDate = data.pl?.dateStart
        ? Number(data.pl.dateStart.slice(0, 4))
        : null
      const yearFromDate =
        parsedYearFromDate !== null && Number.isFinite(parsedYearFromDate)
          ? parsedYearFromDate
          : null
      return {
        slug,
        year: getYearFromSlug(slug) ?? yearFromDate,
        dateStart: data.pl?.dateStart ?? data.en?.dateStart ?? "",
        data,
      }
    })
    .sort((a, b) => {
      const yearA = a.year ?? 0
      const yearB = b.year ?? 0
      if (yearA !== yearB) return yearB - yearA
      if (a.dateStart !== b.dateStart) return a.dateStart < b.dateStart ? 1 : -1
      return a.slug < b.slug ? 1 : -1
    })
}

export { formatDateLong, formatDateRange, formatDateShort }

export function getSiteConfig(): SiteConfig {
  const filePath = path.join(contentRoot, "site.md")
  const { data } = readMarkdownFile<SiteConfig>(filePath)
  return data
}

export function getHomePage(): HomePage {
  const filePath = path.join(contentRoot, "home.md")
  const { data } = readMarkdownFile<HomePage>(filePath)
  return data
}

export function getNewsIndex(): NewsIndex {
  const site = getSiteConfig()
  return (
    site.newsIndex ?? {
      eyebrow: "",
      title: "",
      description: "",
    }
  )
}

export function getAllNewsPosts(): NewsPost[] {
  const dirPath = path.join(contentRoot, "news")
  return getMarkdownFiles(dirPath)
    .filter((file) => file !== "index.md")
    .map((file) => {
      const slug = file.replace(/\.md$/, "")
      const { data, content } = readMarkdownFile<Omit<NewsPost, "slug">>(
        path.join(dirPath, file)
      )
      return {
        slug,
        ...data,
        body: content,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getNewsPostBySlug(slug: string): NewsPost | null {
  const filePath = path.join(contentRoot, "news", `${slug}.md`)
  if (!fs.existsSync(filePath)) {
    return null
  }
  const { data, content } = readMarkdownFile<Omit<NewsPost, "slug">>(filePath)
  return {
    slug,
    ...data,
    body: content,
  }
}

export function getChampionshipSlugs() {
  return getChampionshipEntries().map((entry) => entry.slug)
}

export function getLatestChampionshipSlug(): string | null {
  return getChampionshipEntries()[0]?.slug ?? null
}

function championshipLink(entry: ChampionshipFileEntry) {
  return {
    slug: entry.slug,
    href: entry.data.redirectUrl || `/${entry.slug}/`,
    englishUrl: entry.data.redirectUrl ? entry.data.englishUrl : `/${entry.slug}/en/`,
    year: entry.year,
    label: entry.year ? `ICCK ${entry.year}` : entry.slug,
  }
}

export function getChampionshipNavItems() {
  return getChampionshipEntries().map(championshipLink)
}

function archiveLinks([current, ...older]: ChampionshipFileEntry[]) {
  // The event site can reuse its homepage for the next edition.
  const latestHref = championshipLink(current).href
  return older.map(championshipLink)
    .filter(({ href }) => href !== latestHref)
    .map(({ href, englishUrl, year, slug }) => ({ href, englishUrl, label: year?.toString() ?? slug }))
}

export function getChampionshipOverview(labels = getHomePage().eventHighlight) {
  const entries = getChampionshipEntries()
  const current = entries[0]
  if (!current) return null

  const { registrationUrl, englishRegistrationUrl, pl } = current.data
  const venue = pl && normalizeChampionshipContent(pl).sections.find(
    ({ id }) => id === "venue"
  )
  const latest = championshipLink(current)
  const { englishUrl } = latest
  return {
    ...latest,
    title: pl?.title,
    infoLabel: labels?.infoLabel || latest.label,
    dateStart: pl?.dateStart,
    dateEnd: pl?.dateEnd || pl?.dateStart,
    location: pl?.location,
    address: venue?.address,
    registration: registrationUrl && registrationUrl !== latest.href && labels?.registrationLabel
      ? { label: labels.registrationLabel, href: registrationUrl }
      : null,
    english: englishUrl && englishUrl !== latest.href && labels?.englishLabel
      ? { label: labels.englishLabel, href: englishUrl, lang: "en" as const }
      : null,
    englishRegistration: englishRegistrationUrl && labels?.englishRegistrationLabel
      && ![latest.href, englishUrl, registrationUrl].includes(englishRegistrationUrl)
      ? { label: labels.englishRegistrationLabel, href: englishRegistrationUrl, lang: "en" as const }
      : null,
    archive: archiveLinks(entries),
  }
}

export function getChampionshipContentBySlug(slug: string) {
  const entries = getChampionshipEntries()
  const entry = entries.find((item) => item.slug === slug)
  if (!entry) return null
  if (entry.data.redirectUrl) return { redirectUrl: entry.data.redirectUrl }
  const latest = entries[0]
  return {
    archive: archiveLinks(entries),
    currentEdition: entry === latest ? null : championshipLink(latest),
    pl: normalizeChampionshipContent(entry.data.pl),
    en: normalizeChampionshipContent(entry.data.en),
  }
}

export function getChampionshipContent(lang: "pl" | "en") {
  const [latest] = getChampionshipEntries()
  if (!latest) {
    throw new Error("Missing championship content files.")
  }
  return normalizeChampionshipContent(latest.data[lang])
}

export function getVideosIndex(): VideoIndex {
  const site = getSiteConfig()
  const data = site.videosIndex
  return {
    eyebrow: data?.eyebrow ?? "",
    title: data?.title ?? "",
    description: data?.description ?? "",
    videos: data?.videos ?? [],
  }
}

export function getVideos(): VideoEntry[] {
  const site = getSiteConfig()
  return [...(site.videosIndex?.videos ?? [])].sort((a, b) => a.order - b.order)
}

export function getFundingIndex(): FundingIndex {
  const site = getSiteConfig()
  const data = site.fundingIndex
  return {
    eyebrow: data?.eyebrow ?? "",
    title: data?.title ?? "",
    description: data?.description ?? "",
    entries: data?.entries ?? [],
  }
}

export function getFunding(): FundingGrant[] {
  const site = getSiteConfig()
  return site.fundingIndex?.entries ?? []
}

export function getBrandPage(): BrandPage {
  const filePath = path.join(contentRoot, "marka.md")
  const { data } = readMarkdownFile<BrandPage>(filePath)
  return data
}

export function getStowarzyszeniePages(): SimplePage[] {
  return getSimplePages("stowarzyszenie")
}

export function getStowarzyszeniePageBySlug(
  slug: string
): SimplePage | null {
  return getSimplePageBySlug("stowarzyszenie", slug)
}

export function getPozostalePages(): SimplePage[] {
  return getSimplePages("pozostale")
}

export function getPozostalePageBySlug(slug: string): SimplePage | null {
  return getSimplePageBySlug("pozostale", slug)
}
