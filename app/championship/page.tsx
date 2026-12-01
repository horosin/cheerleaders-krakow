import { notFound } from "next/navigation"

import { getLatestChampionshipSlug } from "@/lib/content"
import { championshipMetadata, renderChampionshipPageBySlug } from "@/app/championship/championship-page-content"

export const dynamic = "force-static"

export function generateMetadata() {
  return championshipMetadata(getLatestChampionshipSlug(), "/championship/")
}

export default async function ChampionshipPage() {
  const latestSlug = getLatestChampionshipSlug()
  if (!latestSlug) {
    notFound()
  }

  const page = await renderChampionshipPageBySlug(latestSlug, true)
  if (!page) {
    notFound()
  }

  return page
}
