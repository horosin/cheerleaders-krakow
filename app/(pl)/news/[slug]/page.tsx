import Link from "next/link"
import { notFound } from "next/navigation"

import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData, NewsArticleData } from "@/components/structured-data"
import { Icon } from "@/components/icon"
import {
  formatDateLong,
  getAllNewsPosts,
  getNewsIndex,
  getNewsPostBySlug,
  getSiteConfig,
} from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { imageSrcSet } from "@/lib/static-images.mjs"
import { pageMetadata } from "@/lib/site-url"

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
  return pageMetadata({
    lang: "pl",
    path: `/news/${post.slug}/`,
    title: post.title,
    description: post.excerpt,
    article: post,
  })
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const bodyHtml = await renderMarkdown(post.body, { article: true })
  const site = getSiteConfig("pl")

  return (
    <main>
      <BreadcrumbData lang="pl" title={post.title} parent={{ title: getNewsIndex().title, path: "/news/" }} />
      <NewsArticleData post={post} site={site} />
      <PageIntro
        eyebrow={post.category}
        title={post.title}
        description={
          <>
            <time dateTime={post.date}>{formatDateLong(post.date, "pl-PL")}</time>
            {" · "}{site.title}
          </>
        }
        image={post.heroImage}
        imageSrcSet={imageSrcSet(post.heroImage, "news")}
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
