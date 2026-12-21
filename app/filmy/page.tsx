import { PageIntro } from "@/components/section-heading"
import { VideoCard } from "@/components/cards"
import { formatDateLong, getVideos, getVideosIndex } from "@/lib/content"

export default function VideosPage() {
  const videosIndex = getVideosIndex()
  const videos = getVideos()

  return (
    <main>
      <PageIntro {...videosIndex} />

      {videos.length > 0 && (
        <section className="site-wrap section-pad grid gap-x-12 gap-y-20 md:grid-cols-2">
          {videos.map((video) => (
            <VideoCard
              key={video.title}
              title={video.title}
              date={formatDateLong(video.date, "pl-PL")}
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
