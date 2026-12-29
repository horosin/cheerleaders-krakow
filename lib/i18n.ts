export const locales = ["pl", "en"] as const
export type Locale = typeof locales[number]
export type Localized<T> = Record<Locale, T>

export const dateLocales = { pl: "pl-PL", en: "en-GB" }

export function championshipPaths(slug: string): Localized<string> {
  // Published archive links use an English suffix. Keep those URLs stable.
  return { pl: `/${slug}/`, en: `/${slug}/en/` }
}

export const routes = {
  home: { pl: "/", en: "/en/" },
  videos: { pl: "/filmy/", en: "/en/videos/" },
  brand: { pl: "/marka/", en: "/en/brand/" },
  championship: championshipPaths("championship"),
}

export function translatedPaths(pathname: string, lang: Locale, slug?: string) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/"
  const pages = Object.values(routes)
  if (slug) pages.push(championshipPaths(slug))
  return pages.find((page) => page[lang] === path)
}

export const clubPages = [
  "zapisy",
  "pierwszy-trening",
  "zespoly",
  "cheerleading",
  "dla-rodzicow",
  "kontakt",
  "zawody-i-pokazy",
] as const

export function polishOnly(href: string) {
  const path = href.split(/[?#]/, 1)[0].replace(/\/$/, "")
  return /^\/(news|stowarzyszenie|pozostale|finansowanie)(\/|$)/.test(path)
    || clubPages.some(slug => path === `/${slug}`)
}
