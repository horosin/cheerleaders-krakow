import { notFound } from "next/navigation"

import { SimplePage } from "@/components/simple-page"
import {
  getStowarzyszeniePageBySlug,
  getStowarzyszeniePages,
} from "@/lib/content"
import { markdownSummary, renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/site-url"

export const dynamicParams = false
export const dynamic = "force-static"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getStowarzyszeniePages().map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const page = getStowarzyszeniePageBySlug(slug)
  if (!page) return {}
  return pageMetadata({
    lang: "pl",
    path: `/stowarzyszenie/${page.slug}/`,
    title: page.title,
    description: page.description?.trim() || markdownSummary(page.body) || page.title,
  })
}

export default async function StowarzyszeniePage({ params }: PageProps) {
  const { slug } = await params
  const page = getStowarzyszeniePageBySlug(slug)

  if (!page) {
    notFound()
  }

  const bodyHtml = await renderMarkdown(page.body, { article: true })

  return <SimplePage title={page.title} bodyHtml={bodyHtml} />
}
