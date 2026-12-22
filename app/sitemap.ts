import type { MetadataRoute } from "next"

import { toAbsoluteUrl } from "@/lib/site-url"
import {
  getAllNewsPosts,
  getChampionshipNavItems,
  getPozostalePages,
  getStowarzyszeniePages,
} from "@/lib/content"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/news/",
    "/filmy/",
    "/finansowanie/",
    "/marka/",
  ]

  const championships = getChampionshipNavItems()
  const championshipRoutes = championships
    .filter(({ href }) => href.startsWith("/"))
    .flatMap(({ href, englishUrl }) => englishUrl ? [href, englishUrl] : [href])
  if (championships[0]?.href.startsWith("/")) {
    championshipRoutes.unshift("/championship/")
  }
  const newsRoutes = getAllNewsPosts().map((post) => `/news/${post.slug}/`)
  const stowarzyszenieRoutes = getStowarzyszeniePages().map(
    (page) => `/stowarzyszenie/${page.slug}/`
  )
  const pozostaleRoutes = getPozostalePages().map(
    (page) => `/pozostale/${page.slug}/`
  )

  return [
    ...staticRoutes,
    ...championshipRoutes,
    ...newsRoutes,
    ...stowarzyszenieRoutes,
    ...pozostaleRoutes,
  ].map((pathname) => ({
    url: toAbsoluteUrl(pathname),
  }))
}
