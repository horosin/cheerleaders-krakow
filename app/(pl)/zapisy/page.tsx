import Link from "next/link"
import { ClubGuide } from "@/components/club-guide"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { getClubPage, getHomePage } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

const page = getClubPage("zapisy")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function SignupPage() {
  const { primaryCta } = getHomePage("pl").ctaBand

  return (
    <ClubGuide page={page} asideFirst aside={
      <>
        <h2 className="eyebrow mb-4">Zgłoszenie do grupy</h2>
        <Button asChild size="lg">
          <a href={primaryCta.href}>
            {primaryCta.label}
            <Icon name="arrow_outward" />
          </a>
        </Button>
        <Link className="text-link mt-3 flex w-fit" href="/kontakt/">
          Najpierw chcę o coś zapytać
          <Icon name="arrow_forward" className="size-4" />
        </Link>
      </>
    } />
  )
}
