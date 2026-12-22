import Link from "next/link"

import { Icon } from "@/components/icon"
import { PageIntro } from "@/components/section-heading"
import { getAllNewsPosts, getNewsIndex } from "@/lib/content"

const monthShort = [
  "Sty",
  "Lut",
  "Mar",
  "Kwi",
  "Maj",
  "Cze",
  "Lip",
  "Sie",
  "Wrz",
  "Paź",
  "Lis",
  "Gru",
]

function getDateParts(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return { day: "--", month: "--", year: "----" }
  }
  return {
    day: date.getUTCDate().toString().padStart(2, "0"),
    month: monthShort[date.getUTCMonth()],
    year: date.getUTCFullYear().toString(),
  }
}

export default function NewsPage() {
  const newsIndex = getNewsIndex()
  const posts = getAllNewsPosts()

  return (
    <main>
      <PageIntro {...newsIndex} />

      <section className="section-pad">
        <div className="site-wrap flex max-w-4xl flex-col gap-8">
          {posts.map((post) => {
            const { day, month, year } = getDateParts(post.date)
            return (
              <article
                key={post.slug}
                className="group relative flex flex-col overflow-hidden rounded-xl border transition-colors hover:border-primary md:flex-row"
              >
                <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 bg-primary p-4 text-primary-foreground md:w-32 md:flex-col md:gap-1 md:py-8">
                  <span className="text-3xl leading-none font-extrabold tabular-nums md:text-4xl">
                    {day}
                  </span>
                  <span className="text-sm font-bold tracking-widest uppercase">{month}</span>
                  <span className="text-sm">{year}</span>
                  {post.category && (
                    <span className="text-center text-xs font-medium md:mt-4">
                      {post.category}
                    </span>
                  )}
                </div>
                <div className="flex-1 p-6 md:p-9">
                  <h2 className="mb-4 text-2xl leading-tight font-bold tracking-tight group-hover:text-primary md:text-3xl">
                    <Link href={`/news/${post.slug}/`} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">{post.excerpt}</p>
                  <span className="text-link mt-3 text-sm" aria-hidden="true">
                    Czytaj dalej
                    <Icon name="arrow_forward" className="size-4" />
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
