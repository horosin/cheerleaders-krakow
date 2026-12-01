import type { MetadataRoute } from "next"

import {
  getAllNewsPosts,
  getChampionshipSlugs,
  getPozostalePages,
  getStowarzyszeniePages,
} from "@/lib/content"

import { siteUrl } from "@/lib/seo"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/news/",
    "/dolacz/",
    "/zespoly/",
    "/kontakt/",
    "/championship/",
    "/filmy/",
    "/finansowanie/",
    "/marka/",
  ]

  const championshipRoutes = getChampionshipSlugs().slice(1).map((slug) => `/${slug}/`)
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
    url: `${siteUrl}${pathname}`,
  }))
}
