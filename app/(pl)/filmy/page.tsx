import { VideosPage, getVideosMetadata } from "@/components/videos-page"

export function generateMetadata() {
  return getVideosMetadata("pl")
}

export default function Page() {
  return <VideosPage lang="pl" />
}
