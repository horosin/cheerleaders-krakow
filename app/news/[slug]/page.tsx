import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { ArticlePhoto, TextLink } from "@/components/club-ui"
import { formatDateLong, getAllNewsPosts, getNewsPostBySlug } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/seo"

export const dynamicParams = false
type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllNewsPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)
  if (!post) return {}
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    image: post.heroImage,
    path: `/news/${post.slug}/`,
    publishedTime: post.date,
  })
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)
  if (!post) notFound()

  const bodyHtml = await renderMarkdown(post.body)
  const related = getAllNewsPosts().filter((entry) => entry.slug !== slug).slice(0, 2)

  return (
    <main>
      <article>
        <header className="article-masthead">
          <div className="club-wrap article-masthead-inner">
            <Link href="/news/" prefetch={false} className="club-text-link"><ArrowLeft size={17} aria-hidden="true" /> Aktualności</Link>
            <div className="club-kicker article-date">
              {post.date && <time dateTime={post.date}>{formatDateLong(post.date, "pl-PL")}</time>}
              {post.category && <span>{post.category}</span>}
            </div>
            <h1 className="club-display">{post.title}</h1>
            {post.archiveTarget && (
              <div className="article-archive">
                <p>To ogłoszenie jest archiwalne.</p>
                <TextLink href={post.archiveTarget}>Aktualne informacje o zapisach</TextLink>
              </div>
            )}
          </div>
        </header>
        <div className="club-wrap article-grid">
          <div className="article-main">
            {post.heroImage && <figure className="article-photo"><ArticlePhoto src={post.heroImage} alt={post.heroImageAlt} /></figure>}
            <div className="prose club-prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
          </div>
          {related.length > 0 && <aside className="article-related">
            <h2>Przeczytaj także</h2>
            {related.map((entry) => <TextLink key={entry.slug} href={`/news/${entry.slug}/`}>{entry.title}</TextLink>)}
          </aside>}
        </div>
      </article>
    </main>
  )
}
