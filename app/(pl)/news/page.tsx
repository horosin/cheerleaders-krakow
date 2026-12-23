import Link from "next/link"

import { Icon } from "@/components/icon"
import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"
import { getAllNewsPosts, getNewsIndex } from "@/lib/content"
import { getPolishDateParts } from "@/lib/content/date"
import { imageSrcSet } from "@/lib/static-images.mjs"
import { pageMetadata } from "@/lib/site-url"

export function generateMetadata() {
  const { title, description } = getNewsIndex()
  return pageMetadata({ lang: "pl", path: "/news/", title, description })
}

export default function NewsPage() {
  const newsIndex = getNewsIndex()
  const posts = getAllNewsPosts()

  return (
    <main>
      <BreadcrumbData lang="pl" title={newsIndex.title} />
      <PageIntro {...newsIndex} compact />

      <section className="site-wrap max-w-5xl divide-y py-4 md:py-6">
        {posts.map((post) => {
          const date = getPolishDateParts(post.date)
          return (
            <article
              key={post.slug}
              className="news-entry flex flex-col items-start gap-3 py-7 md:flex-row md:gap-8 md:py-10 lg:gap-12"
            >
              <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm md:w-32 md:flex-col md:items-start md:gap-3">
                {date && (
                  <time dateTime={post.date} className="flex items-center gap-1 font-bold text-primary tabular-nums md:flex-col md:items-start">
                    <span className="md:text-5xl md:leading-none md:font-extrabold">{date.day}</span>
                    <span>{date.month} {date.year}</span>
                  </time>
                )}
                {post.category && (
                  <span className="text-balance text-muted-foreground">{post.category}</span>
                )}
              </div>
              <div className="min-w-0 grow">
                <h2 className="mb-3 text-2xl leading-tight font-bold tracking-tight text-pretty md:text-3xl">
                  <Link href={`/news/${post.slug}/`}>{post.title}</Link>
                </h2>
                <p className="line-clamp-3 leading-relaxed text-pretty text-muted-foreground md:line-clamp-none">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary" aria-hidden="true">
                  Czytaj dalej
                  <Icon name="arrow_forward" className="size-4" />
                </span>
              </div>
              {post.heroImage && (
                <div className="news-photo hidden aspect-[3/2] w-[25%] shrink-0 md:block">
                  <img src={post.heroImage} srcSet={imageSrcSet(post.heroImage, "news")} sizes="(max-width: 767px) 0px, 256px" alt="" loading="lazy" />
                </div>
              )}
            </article>
          )
        })}
      </section>
    </main>
  )
}
