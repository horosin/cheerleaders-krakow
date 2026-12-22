import Link from "next/link"
import { notFound } from "next/navigation"

import { PageIntro } from "@/components/section-heading"
import { Icon } from "@/components/icon"
import {
  formatDateLong,
  getAllNewsPosts,
  getNewsPostBySlug,
} from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"

export const dynamicParams = false

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllNewsPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)
  if (!post) return {}
  return {
    title: `${post.title} | Cheerleaders Kraków`,
    description: post.excerpt,
  }
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const bodyHtml = await renderMarkdown(post.body, { article: true })

  return (
    <main>
      <PageIntro
        eyebrow={post.category}
        title={post.title}
        description={formatDateLong(post.date, "pl-PL")}
        image={post.heroImage}
        imageAlt={post.heroImageAlt}
        compact
      />

      <article className="site-wrap reading">
        <div className="prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        <div className="mt-10 border-t pt-5">
          <Link href="/news/" className="text-link">
            <Icon name="arrow_back" className="size-4" />
            Wróć do aktualności
          </Link>
        </div>
      </article>
    </main>
  )
}
