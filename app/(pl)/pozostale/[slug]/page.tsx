import { notFound } from "next/navigation"

import { SimplePage } from "@/components/simple-page"
import { getPozostalePageBySlug, getPozostalePages } from "@/lib/content"
import { markdownSummary, renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/site-url"

export const dynamicParams = false
export const dynamic = "force-static"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPozostalePages().map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const page = getPozostalePageBySlug(slug)
  if (!page) return {}
  return pageMetadata({
    lang: "pl",
    path: `/pozostale/${page.slug}/`,
    title: page.title,
    description: page.description?.trim() || markdownSummary(page.body) || page.title,
  })
}

export default async function PozostalePage({ params }: PageProps) {
  const { slug } = await params
  const page = getPozostalePageBySlug(slug)

  if (!page) {
    notFound()
  }

  const bodyHtml = await renderMarkdown(page.body, { article: true })

  return <SimplePage title={page.title} bodyHtml={bodyHtml} />
}
