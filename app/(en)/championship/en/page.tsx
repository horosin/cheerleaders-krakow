import { getChampionshipMetadata, LatestChampionshipPage } from "@/components/championship/championship-page-content"

export function generateMetadata() {
  return getChampionshipMetadata("en")
}

export default function Page() {
  return <LatestChampionshipPage lang="en" />
}
