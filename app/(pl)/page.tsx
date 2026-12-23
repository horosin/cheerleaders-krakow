import { HomePage, getHomeMetadata } from "@/components/home/home-page"

export function generateMetadata() {
  return getHomeMetadata("pl")
}

export default function Page() {
  return <HomePage lang="pl" />
}
