import { ClubGuide, TrainingVenue } from "@/components/club-guide"
import { getClubPage } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

const page = getClubPage("pierwszy-trening")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function FirstPracticePage() {
  return <ClubGuide page={page} aside={<TrainingVenue />} />
}
