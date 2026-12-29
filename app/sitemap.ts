import type { MetadataRoute } from "next"

import { toAbsoluteUrl } from "@/lib/site-url"
import { clubPages, locales, routes } from "@/lib/i18n"
import {
  getAllNewsPosts,
  getLocalChampionshipPaths,
  getPozostalePages,
  getStowarzyszeniePages,
} from "@/lib/content"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const translated = locales.flatMap((lang) => [
    routes.home[lang],
    routes.videos[lang],
    routes.brand[lang],
  ])

  return [
    ...translated,
    ...clubPages.map(slug => `/${slug}/`),
    ...getLocalChampionshipPaths(),
    "/news/",
    "/finansowanie/",
    ...getAllNewsPosts().map((post) => `/news/${post.slug}/`),
    ...getStowarzyszeniePages().map((page) => `/stowarzyszenie/${page.slug}/`),
    ...getPozostalePages().map((page) => `/pozostale/${page.slug}/`),
  ].map((pathname) => ({ url: toAbsoluteUrl(pathname) }))
}
