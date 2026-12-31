import "server-only"

import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type {
  BrandFile,
  ChampionshipPage,
  ChampionshipSection,
  FundingIndex,
  HomeFile,
  NewsIndex,
  NewsPost,
  SimplePage,
  SiteConfig,
  SiteFile,
} from "@/lib/content/types"
import { championshipPaths, locales, routes, type Locale, type Localized } from "@/lib/i18n"
import { markdownSummary } from "@/lib/markdown"

export { formatDateLong, formatDateRange } from "./date"

const contentRoot = path.join(process.cwd(), "content")

// Pages CMS writes both quoted strings and unquoted YAML dates.
function calendarDate(value: string | Date) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : value
}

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

type SimplePageFrontmatter = Omit<SimplePage, "slug" | "body"> & { slug?: string }

type FixedChampionshipSections = {
  description?: Omit<ChampionshipSection, "id">
  files?: Omit<ChampionshipSection, "id">
  venue?: Omit<ChampionshipSection, "id">
}

type ChampionshipDates = Pick<ChampionshipPage, "dateStart" | "dateEnd" | "videoUrl">
type ChampionshipDetails = Omit<ChampionshipPage, keyof ChampionshipDates> & {
  redirectUrl?: string
  registrationUrl?: string
  mediaUrl?: string
  promoText?: string
  sections?: ChampionshipSection[] | FixedChampionshipSections
}

type ChampionshipRecord = ChampionshipDates & {
  promoImage?: string
  details: Localized<ChampionshipDetails>
}

type ChampionshipFileEntry = {
  slug: string
  year: number | null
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
      description: data.description,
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

function normalizeChampionshipContent(data: ChampionshipRecord, lang: Locale) {
  const { details, dateStart, dateEnd, videoUrl } = data
  const { sections, ...page } = details[lang]
  const fixedOrder = ["description", "files", "venue"] as const
  const normalizedSections = fixedOrder.flatMap((id) => {
    const section = Array.isArray(sections)
      ? sections.find((item) => item.id === id)
      : sections?.[id]
    return section ? [{ id, ...section }] : []
  })

  return {
    page: {
      ...page,
      dateStart,
      dateEnd: dateEnd || dateStart,
      videoUrl: videoUrl?.trim() || undefined,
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
      for (const lang of locales) {
        const details = data.details?.[lang]
        if (!details?.title?.trim()) {
          throw new Error(`Missing ${lang} championship title in ${file}`)
        }
        for (const field of ["redirectUrl", "registrationUrl", "mediaUrl"] as const) {
          const href = details[field]
          if (!href) continue
          const url = new URL(href)
          if (url.protocol !== "https:") {
            throw new Error(`Championship links must use HTTPS in ${file}`)
          }
          details[field] = url.href
        }
      }
      for (const key of ["dateStart", "dateEnd"] as const) {
        data[key] = calendarDate(data[key])
      }
      const dateYear = Number(data.dateStart?.slice(0, 4))
      return {
        slug,
        year: getYearFromSlug(slug) ?? (dateYear || null),
        data,
      }
    })
    .sort((a, b) =>
      (b.year ?? 0) - (a.year ?? 0) ||
      (b.data.dateStart ?? "").localeCompare(a.data.dateStart ?? "") ||
      b.slug.localeCompare(a.slug)
    )
}

function readSiteFile() {
  return readMarkdownFile<SiteFile>(path.join(contentRoot, "site.md")).data
}

export function getSiteConfig(lang: Locale): SiteConfig {
  const site = readSiteFile()
  const venue = site.contact?.trainingVenue
  return {
    title: site.title,
    logo: site.logo,
    tagline: site.tagline?.[lang],
    nav: site.nav[lang],
    cta: site.cta?.[lang],
    footerColumns: site.footerColumns[lang],
    contact: {
      ...site.contact,
      trainingVenue: venue?.name?.[lang] && venue.street && venue.postalCode && venue.city ? {
        ...venue,
        name: venue.name[lang],
        address: `${venue.street}, ${venue.postalCode.replace("-", "‑")} ${venue.city}${lang === "en" ? ", Poland" : ""}`,
      } : undefined,
    },
    socials: site.socials ?? [],
    legal: { copyright: site.legal?.copyright?.[lang] || `© {{year}} ${site.title}` },
  }
}

function readHomeFile() {
  return readMarkdownFile<HomeFile>(path.join(contentRoot, "home.md")).data
}

export function getHomePage(lang: Locale) {
  const home = readHomeFile()
  const { title, description, primaryCta, secondaryCta } = home.ctaBand
  return {
    ...home,
    hero: home.hero[lang],
    teamsSection: home.teamsSection[lang],
    clubSection: home.clubSection[lang],
    eventHighlight: home.eventHighlight[lang],
    videoHighlight: home.videoHighlight[lang],
    ctaBand: {
      title: title[lang],
      description: description[lang],
      audience: home.ctaBand.audience?.[lang],
      practice: home.ctaBand.practice?.[lang],
      primaryCta: { ...primaryCta, label: primaryCta.label[lang] },
      secondaryCta: { ...secondaryCta, label: secondaryCta.label[lang] },
    },
    sponsorsSection: home.sponsorsSection[lang],
    fundingSummarySection: home.fundingSummarySection[lang],
  }
}

export function getNewsIndex(): NewsIndex {
  const site = readSiteFile()
  return (
    site.newsIndex ?? {
      eyebrow: "",
      title: "",
      description: "",
    }
  )
}

function readNewsPost(filePath: string): NewsPost {
  const { data, content } = readMarkdownFile<Omit<NewsPost, "slug" | "body" | "date"> & {
    date: string | Date
  }>(filePath)
  return {
    ...data,
    slug: path.basename(filePath, ".md"),
    date: calendarDate(data.date),
    excerpt: data.excerpt?.trim() || markdownSummary(content) || data.title,
    body: content,
  }
}

export function getAllNewsPosts(): NewsPost[] {
  const dirPath = path.join(contentRoot, "news")
  return getMarkdownFiles(dirPath)
    .filter((file) => file !== "index.md")
    .map((file) => readNewsPost(path.join(dirPath, file)))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getNewsPostBySlug(slug: string): NewsPost | null {
  const filePath = path.join(contentRoot, "news", `${slug}.md`)
  return fs.existsSync(filePath) ? readNewsPost(filePath) : null
}

export function getChampionshipSlugs() {
  return getChampionshipEntries().map((entry) => entry.slug)
}

export function getLatestChampionshipSlug(): string | null {
  return getChampionshipEntries()[0]?.slug ?? null
}

function championshipLink({ slug, year, data }: ChampionshipFileEntry, lang: Locale) {
  return {
    href: data.details[lang].redirectUrl || championshipPaths(slug)[lang],
    label: year ? `ICCK ${year}` : slug,
  }
}

export function getLocalChampionshipPaths() {
  return getChampionshipEntries().flatMap(({ slug, data }) =>
    locales.filter((lang) => !data.details[lang].redirectUrl)
      .map((lang) => championshipPaths(slug)[lang])
  )
}

function archiveLinks([current, ...older]: ChampionshipFileEntry[], lang: Locale) {
  // The event site can reuse its homepage for the next edition.
  const latestHref = championshipLink(current, lang).href
  return older.map((entry) => ({
    href: championshipLink(entry, lang).href,
    label: entry.year?.toString() ?? entry.slug,
  })).filter(({ href }) => href !== latestHref)
}

export function getChampionshipOverview(lang: Locale) {
  const entries = getChampionshipEntries()
  const current = entries[0]
  if (!current) return null

  const { eventHighlight } = readHomeFile()
  const labels = eventHighlight[lang]
  const { page, sections } = normalizeChampionshipContent(current.data, lang)
  const address = sections.find(({ id }) => id === "venue")?.address
  const locationPrefix = `${page.location}, `
  const latest = championshipLink(current, lang)
  const englishUrl = championshipLink(current, "en").href
  const englishRegistrationUrl = current.data.details.en.registrationUrl
  const registration = page.registrationUrl
  const media = page.mediaUrl
  const englishLabel = lang === "pl" && labels.englishLabel
  return {
    ...latest,
    year: current.year,
    shirts: current.year === 2027
      ? { label: lang === "pl" ? "Koszulki ICCK" : "ICCK T-shirts", href: routes.shirts[lang] }
      : null,
    title: page.title,
    promoImage: current.data.promoImage,
    promoText: page.promoText,
    infoLabel: labels.infoLabel || latest.label,
    dateStart: page.dateStart,
    dateEnd: page.dateEnd,
    location: page.location,
    address: address?.startsWith(locationPrefix) ? address.slice(locationPrefix.length) : address,
    registration: registration && registration !== latest.href && labels.registrationLabel
      ? { label: labels.registrationLabel, href: registration }
      : null,
    media: media && media !== latest.href && media !== registration && labels.mediaLabel
      ? { label: labels.mediaLabel, href: media }
      : null,
    english: englishLabel && englishUrl !== latest.href
      ? { label: englishLabel, href: englishUrl, lang: "en" as const }
      : null,
    englishRegistration: lang === "pl" && englishRegistrationUrl && eventHighlight.en.registrationLabel
      && ![latest.href, englishUrl, registration].includes(englishRegistrationUrl)
      ? { label: eventHighlight.en.registrationLabel, href: englishRegistrationUrl, lang: "en" as const }
      : null,
    archive: archiveLinks(entries, lang),
  }
}

export function getChampionshipContentBySlug(slug: string, lang: Locale) {
  const entries = getChampionshipEntries()
  const entry = entries.find((item) => item.slug === slug)
  if (!entry) return null
  const { redirectUrl, title, subtitle } = entry.data.details[lang]
  if (redirectUrl) return { redirectUrl, title, subtitle }
  const latest = entries[0]
  return {
    ...normalizeChampionshipContent(entry.data, lang),
    bilingual: locales.every(locale => !entry.data.details[locale].redirectUrl),
    archive: archiveLinks(entries, lang),
    currentEdition: entry === latest ? null : championshipLink(latest, lang),
  }
}

export function getVideosIndex(lang: Locale) {
  const data = readSiteFile().videosIndex
  return {
    eyebrow: data?.eyebrow?.[lang] ?? "",
    title: data?.title?.[lang] ?? "",
    description: data?.description?.[lang] ?? "",
    videos: (data?.videos ?? [])
      .flatMap((video) => {
        const title = video.title?.[lang]?.trim()
        return title ? [{ ...video, title, date: calendarDate(video.date), category: video.category?.[lang] ?? "" }] : []
      })
      .sort((a, b) => a.order - b.order),
  }
}

export function getFundingIndex(): FundingIndex {
  const site = readSiteFile()
  const data = site.fundingIndex
  return {
    eyebrow: data?.eyebrow ?? "",
    title: data?.title ?? "",
    description: data?.description ?? "",
    entries: data?.entries ?? [],
  }
}

export function getBrandPage(lang: Locale) {
  const { data } = readMarkdownFile<BrandFile>(path.join(contentRoot, "marka.md"))
  return {
    eyebrow: data.eyebrow,
    title: data.title[lang],
    description: data.description[lang],
    paletteIntro: data.paletteIntro[lang],
    palette: data.palette.map((color) => ({ ...color, name: color.name[lang] })),
    typography: {
      ...data.typography,
      title: data.typography.title[lang],
      description: data.typography.description[lang],
    },
    guidelines: data.guidelines[lang],
  }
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

export function getShirts(lang: Locale) {
  const { data } = readMarkdownFile<{
    title: Localized<string>
    description: Localized<string>
    payment: Localized<string>
    pricePLN: number
    black: string
    white: string
  }>(path.join(contentRoot, "shirts.md"))
  if (!Number.isSafeInteger(data.pricePLN) || data.pricePLN <= 0) {
    throw new Error("Shirt price must be a positive whole number in PLN")
  }
  return {
    ...data,
    title: data.title[lang],
    description: data.description[lang],
    payment: data.payment[lang],
  }
}
