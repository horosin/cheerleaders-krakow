import { ClubGuide, TrainingVenue } from "@/components/club-guide"
import { Icon } from "@/components/icon"
import { getClubPage, getSiteConfig } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"
import { QuestionForm } from "./question-form"

const page = getClubPage("kontakt")
export const metadata = pageMetadata({ lang: "pl", ...page })

export default function ContactPage() {
  const { email, phone } = getSiteConfig("pl").contact
  const topics = page.questions?.filter(topic => topic.label?.trim() && topic.text?.trim())

  return (
    <ClubGuide page={page} asideRequiresScript aside={
      email && topics?.length ? <QuestionForm email={email} topics={topics} /> : null
    }>
      <div className="mb-8 flex flex-wrap gap-x-7 border-b pb-5">
        {phone && (
          <a className="text-link" href={`tel:${phone.replace(/\s/g, "")}`}>
            <Icon name="phone" className="size-5" />
            {phone}
          </a>
        )}
        {email && (
          <a className="text-link min-w-0 wrap-anywhere" href={`mailto:${email}`}>
            <Icon name="mail" className="size-5 shrink-0" />
            {email}
          </a>
        )}
        {email && !!topics?.length && (
          <a className="text-link lg:hidden [@media(scripting:none)]:hidden" href="#pytanie">
            <Icon name="arrow_downward" className="size-5" />
            Przygotuj pytanie do klubu
          </a>
        )}
      </div>
      <div className="mb-9">
        <TrainingVenue />
      </div>
    </ClubGuide>
  )
}
