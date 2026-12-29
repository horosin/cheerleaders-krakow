import Link from "next/link"
import { ClubGuide } from "@/components/club-guide"
import { Icon } from "@/components/icon"
import { VideoPlayer } from "@/components/video-player"
import { getClubPage, getHomePage, getVideosIndex } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

const page = getClubPage("cheerleading")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function CheerleadingPage() {
  const { youtubeId, videoHighlight } = getHomePage("pl")
  const film = getVideosIndex("pl").videos.find(video => video.youtubeId === youtubeId)

  return (
    <ClubGuide page={page} aside={
      <>
        <h2 className="mb-4 text-xl font-bold tracking-tight">{videoHighlight.title}</h2>
        <VideoPlayer lang="pl" title={film?.title ?? videoHighlight.title} youtubeId={youtubeId} poster={film?.thumbnail} />
        <Link className="text-link mt-2" href="/filmy/">
          {videoHighlight.ctaLabel}
          <Icon name="arrow_forward" className="size-4" />
        </Link>
      </>
    } />
  )
}
