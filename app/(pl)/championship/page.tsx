import { getChampionshipMetadata, LatestChampionshipPage } from "@/components/championship/championship-page-content"

export function generateMetadata() {
  return getChampionshipMetadata("pl")
}

export default function Page() {
  return <LatestChampionshipPage lang="pl" />
}
