import { VideosPage, getVideosMetadata } from "@/components/videos-page"

export function generateMetadata() {
  return getVideosMetadata("en")
}

export default function Page() {
  return <VideosPage lang="en" />
}
