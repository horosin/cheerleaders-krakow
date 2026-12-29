import Link from "next/link"
import { ClubGuide } from "@/components/club-guide"
import { Icon } from "@/components/icon"
import { getClubPage, getStowarzyszeniePages } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

const page = getClubPage("dla-rodzicow")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function ParentsPage() {
  const pages = getStowarzyszeniePages()
  const documents = ["deklaracje", "standardy-ochrony-maloletnich", "statut"]

  return (
    <ClubGuide page={page} aside={
      <>
        <h2 className="eyebrow mb-2">Dokumenty dla rodziców</h2>
        <ul className="divide-y">
          {documents.map(slug => {
            const document = pages.find(item => item.slug === slug)
            return document && (
              <li key={slug}>
                <Link className="text-link w-full justify-between py-3" href={`/stowarzyszenie/${slug}/`}>
                  {document.title}
                  <Icon name="arrow_forward" className="size-4 shrink-0" />
                </Link>
              </li>
            )
          })}
        </ul>
      </>
    } />
  )
}
