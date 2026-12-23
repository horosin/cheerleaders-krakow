import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"
import { VideoCard } from "@/components/cards"
import { formatDateLong, getVideosIndex } from "@/lib/content"
import { dateLocales, routes, type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/site-url"

export function getVideosMetadata(lang: Locale) {
  const { title, description } = getVideosIndex(lang)
  return pageMetadata({ lang, path: routes.videos, title, description })
}

export function VideosPage({ lang }: { lang: Locale }) {
  const videosIndex = getVideosIndex(lang)
  const { videos } = videosIndex

  return (
    <main>
      <BreadcrumbData lang={lang} title={videosIndex.title} />
      <PageIntro {...videosIndex} />

      {videos.length > 0 && (
        <section className="site-wrap section-pad grid gap-x-10 gap-y-12 md:grid-cols-2">
          {videos.map((video) => (
            <VideoCard
              key={video.youtubeId}
              title={video.title}
              date={video.date}
              dateLabel={formatDateLong(video.date, dateLocales[lang])}
              category={video.category}
              thumbnail={video.thumbnail}
              youtubeId={video.youtubeId}
            />
          ))}
        </section>
      )}
    </main>
  )
}
