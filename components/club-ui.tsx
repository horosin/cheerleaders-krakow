import Link from "next/link"
import Image from "next/image"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { NewsPost } from "@/lib/content/types"
import { formatDateLong } from "@/lib/content/date"

export function Action({ href, children, secondary = false }: {
  href: string
  children: React.ReactNode
  secondary?: boolean
}) {
  return (
    <Link href={href} prefetch={false} className={cn(buttonVariants(), "club-action", secondary && "club-action-secondary")}>
      {children}<ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  )
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} prefetch={false} className="club-text-link">{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>
}

export function PodiumPhoto({ kind = "podium", priority = false, alt }: {
  kind?: "podium" | "rekrutacja"
  priority?: boolean
  alt?: string
}) {
  const height = kind === "podium" ? 1100 : 810
  const srcSet = [480, 672, 800, 1200].map((width) => `/photos/${kind}-${width}.webp ${width}w`).join(", ")
  const sizes = "(max-width: 760px) calc(100vw - 36px), (max-width: 1350px) 55vw, 740px"
  return (
    <>
      {priority && <link rel="preload" as="image" imageSrcSet={srcSet} imageSizes={sizes} fetchPriority="high" />}
      {/* eslint-disable-next-line @next/next/no-img-element -- Pre-encoded responsive assets for the static export. */}
      <img
        src={`/photos/${kind}-800.webp`}
        srcSet={srcSet}
        sizes={sizes}
        width={1200}
        height={height}
        alt={alt || "Drużyna Cheerleaders Kraków z medalami i pucharem na podium mistrzostw Polski"}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </>
  )
}

export function ArticlePhoto({ src, alt }: { src: string; alt?: string }) {
  if (src === "/uploads/cheer.jpg") return <PodiumPhoto kind="rekrutacja" priority alt={alt} />
  return <Image src={src} alt={alt ?? ""} width={1100} height={760} unoptimized className="article-cms-photo" />
}

export function NewsRows({ posts }: { posts: NewsPost[] }) {
  return (
    <ul className="news-rows" role="list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/news/${post.slug}/`} prefetch={false}>
            <span className="news-row-meta">
              {post.date && <time dateTime={post.date}>{formatDateLong(post.date, "pl-PL")}</time>}
              {post.category && <span>{post.category}</span>}
            </span>
            <span>
              <span className="news-row-title">{post.title}</span>
              {post.excerpt && <span className="news-row-excerpt">{post.excerpt}</span>}
            </span>
            <ArrowUpRight className="news-row-arrow" size={22} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function PageIntro({ title, description, eyebrow, children }: {
  title: string
  description?: string
  eyebrow?: string
  children?: React.ReactNode
}) {
  return (
    <header className="club-wrap page-intro">
      {eyebrow && eyebrow !== title && <p className="club-kicker"><ArrowDownRight size={15} aria-hidden="true" />{eyebrow}</p>}
      <h1 className="club-display">{title}</h1>
      {description && <p className="club-lead">{description}</p>}
      {children}
    </header>
  )
}
