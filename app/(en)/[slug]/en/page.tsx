import {
  ChampionshipYearPage,
  getChampionshipMetadata,
  getChampionshipParams,
} from "@/components/championship/championship-page-content"

export const dynamicParams = false
export const generateStaticParams = getChampionshipParams

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps) {
  return getChampionshipMetadata("en", (await params).slug)
}

export default async function Page({ params }: PageProps) {
  return <ChampionshipYearPage slug={(await params).slug} lang="en" />
}
