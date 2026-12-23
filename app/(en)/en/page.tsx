import { HomePage, getHomeMetadata } from "@/components/home/home-page"

export function generateMetadata() {
  return getHomeMetadata("en")
}

export default function Page() {
  return <HomePage lang="en" />
}
