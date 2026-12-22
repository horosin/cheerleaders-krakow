import Link from "next/link"
import { notFound } from "next/navigation"

import { PageIntro } from "@/components/section-heading"
import { Icon } from "@/components/icon"
import {
  formatDateShort,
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

  const bodyHtml = await renderMarkdown(post.body)

  return (
    <main>
      <PageIntro
        eyebrow={post.category}
        title={post.title}
        description={formatDateShort(post.date)}
        image={post.heroImage}
      />

      <section className="section-pad">
        <div className="site-wrap max-w-3xl">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />
          <div className="mt-12">
            <Link
              href="/news/"
              className="text-link"
            >
              <Icon name="arrow_back" className="size-4" />
              Wróć do aktualności
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
