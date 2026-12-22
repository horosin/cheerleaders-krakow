import { notFound } from "next/navigation"

import { getChampionshipNavItems } from "@/lib/content"
import {
  getChampionshipMetadata,
  renderChampionshipPageBySlug,
} from "@/app/championship/championship-page-content"

export const dynamicParams = false
export const dynamic = "force-static"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getChampionshipNavItems()
    .filter(({ href }) => href.startsWith("/"))
    .map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  return getChampionshipMetadata(slug, "en")
}

export default async function EnglishChampionshipPage({ params }: PageProps) {
  const { slug } = await params
  const page = await renderChampionshipPageBySlug(slug, "en")
  if (!page) notFound()
  return page
}
