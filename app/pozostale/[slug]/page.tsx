import { notFound } from "next/navigation"

import { SimplePage } from "@/components/simple-page"
import { getPozostalePageBySlug, getPozostalePages } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"
import { renderMarkdown } from "@/lib/markdown"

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
  return pageMetadata({ title: page.title, path: `/pozostale/${slug}/` })
}

export default async function PozostalePage({ params }: PageProps) {
  const { slug } = await params
  const page = getPozostalePageBySlug(slug)

  if (!page) {
    notFound()
  }

  const bodyHtml = await renderMarkdown(page.body)

  return <SimplePage title={page.title} bodyHtml={bodyHtml} />
}
