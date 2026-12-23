import type { Locale, Localized } from "@/lib/i18n"

export type NavItem = {
  label: string
  href?: string
  badge?: string
  children?: NavItemChild[]
  autoChildren?: string
  archive?: NavItemChild[]
  year?: number | null
}

export type NavItemChild = {
  label: string
  href: string
  lang?: Locale
}

type TrainingVenue = {
  name: Localized<string>
  street: string
  postalCode: string
  city: string
}

export type SiteConfig = {
  title: string
  logo?: string
  tagline?: string
  nav: NavItem[]
  cta?: ButtonLink
  footerColumns: Array<{
    title: string
    links?: NavItemChild[]
  }>
  contact: {
    email: string
    phone: string
    mapUrl?: string
    trainingVenue?: Omit<TrainingVenue, "name"> & { name: string; address: string }
  }
  socials: ButtonLink[]
  legal: {
    copyright: string
  }
}

// These types mirror the localization boundaries in .pages.yml.
type ButtonLink = { label: string; href: string }
type SharedLink = { label: Localized<string>; href: string }
type Heading = { eyebrow: string; title: string }
type Highlight = Heading & { description: string; ctaLabel: string; ctaHref: string }

export type SiteFile = {
  title: string
  logo?: string
  tagline?: Localized<string>
  nav: Localized<NavItem[]>
  cta?: Localized<ButtonLink>
  footerColumns: Localized<SiteConfig["footerColumns"]>
  contact: {
    email: string
    phone: string
    mapUrl?: string
    trainingVenue?: TrainingVenue
  }
  socials: ButtonLink[]
  legal?: { copyright?: Localized<string> }
  newsIndex?: NewsIndex
  fundingIndex?: FundingIndex
  videosIndex?: {
    eyebrow: Localized<string>
    title: Localized<string>
    description: Localized<string>
    videos?: VideoEntry[]
  }
}

export type HomeFile = {
  hero: Localized<{
    title: string
    subtitle: string
    metaTitle?: string
    metaDescription?: string
    primaryCta: ButtonLink
    secondaryCta: ButtonLink
  }>
  teamsSection: Localized<Heading & { subtitle?: string }>
  teams: Team[]
  clubSection: Localized<Heading & {
    description?: string
    image?: string
    imageAlt?: string
    ctaLabel: string
    ctaHref: string
  }>
  eventHighlight: Localized<{
    infoLabel: string
    registrationLabel: string
    mediaLabel?: string
    englishLabel?: string
  }>
  videoHighlight: Localized<Highlight>
  youtubeId: string
  ctaBand: {
    title: Localized<string>
    description: Localized<string>
    audience?: Localized<string>
    practice?: Localized<string>
    primaryCta: SharedLink
    secondaryCta: SharedLink
  }
  sponsorsSection: Localized<Heading>
  sponsors: Sponsor[]
  fundingSummarySection: Localized<Highlight>
}

export type Team = {
  name: string
  coach: string
  logo?: string
  icon?: string
}

export type Sponsor = {
  name: string
  logo?: string
  href?: string
}

export type NewsIndex = {
  eyebrow: string
  title: string
  description: string
}

export type NewsPost = {
  slug: string
  title: string
  date: string
  category?: string
  excerpt: string
  heroImage?: string
  heroImageAlt?: string
  body: string
}

export type ChampionshipPage = {
  eyebrow: string
  title: string
  subtitle: string
  dateStart: string
  dateEnd: string
  location: string
  videoUrl?: string
  ctas: Array<{ label: string; href: string; variant: "primary" | "secondary" }>
  sidebarHelp?: {
    title: string
    description: string
    ctaLabel: string
    ctaHref: string
  }
  richText?: string
}

export type ChampionshipSection = {
  id: string
  navLabel?: string
  title: string
  icon?: string
  body?: string
  cards?: Array<{
    title: string
    description: string
    file?: string
    href?: string
    meta?: string
    icon?: string
  }>
  mapEmbed?: string
  address?: string
  image?: string
}

type VideoEntry = {
  title?: Partial<Localized<string>>
  date: string
  category?: Partial<Localized<string>>
  thumbnail: string
  youtubeId: string
  order: number
}

export type FundingIndex = {
  eyebrow: string
  title: string
  description: string
  entries: FundingGrant[]
}

export type FundingGrant = {
  organization: string
  period: string
  title: string
  summary: string
  reportUrl?: string
  supportAmount?: string
  accentColor: string
  icon: string
}

type Description = { title: string; description: string }

export type BrandFile = {
  eyebrow: string
  title: Localized<string>
  description: Localized<string>
  paletteIntro: Localized<Description>
  palette: Array<{ name: Localized<string>; hex: string; rgb: string }>
  typography: {
    title: Localized<string>
    description: Localized<string>
    headingFont: string
    bodyFont: string
  }
  guidelines: Localized<Description>
}

export type SimplePage = {
  slug: string
  title: string
  description?: string
  navLabel?: string
  order?: number
  body: string
}
