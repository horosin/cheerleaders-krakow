import { PageIntro } from "@/components/section-heading"
import { VideoCard } from "@/components/cards"
import { formatDateLong, getVideosIndex } from "@/lib/content"
import { dateLocales, routes, type Locale } from "@/lib/i18n"
import { alternates } from "@/lib/site-url"

export function getVideosMetadata(lang: Locale) {
  const { title, description } = getVideosIndex(lang)
  return {
    title: `${title} | Cheerleaders Kraków`,
    description,
    alternates: alternates(routes.videos, lang),
  }
}

export function VideosPage({ lang }: { lang: Locale }) {
  const videosIndex = getVideosIndex(lang)
  const { videos } = videosIndex

  return (
    <main>
      <PageIntro {...videosIndex} />

      {videos.length > 0 && (
        <section className="site-wrap section-pad grid gap-x-12 gap-y-20 md:grid-cols-2">
          {videos.map((video) => (
            <VideoCard
              key={video.youtubeId}
              title={video.title}
              date={formatDateLong(video.date, dateLocales[lang])}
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
