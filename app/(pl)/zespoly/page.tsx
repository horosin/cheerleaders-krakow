import Image from "next/image"
import { ClubGuide } from "@/components/club-guide"
import { getClubPage, getHomePage } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

const page = getClubPage("zespoly")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function TeamsPage() {
  const { teams } = getHomePage("pl")

  return (
    <ClubGuide page={page} asideFirst aside={
      <>
        <h2 className="eyebrow">Kto prowadzi zajęcia?</h2>
        <ul className="divide-y">
          {teams.map(({ name, coach, logo }) => (
            <li key={name} className="flex items-center justify-between gap-5 py-4">
              <div>
                <h3 className="text-xl font-bold tracking-tight">{name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{coach}</p>
              </div>
              {logo && <Image src={logo} alt="" width={80} height={56} className="h-14 w-20 shrink-0 object-contain" />}
            </li>
          ))}
        </ul>
      </>
    } />
  )
}
