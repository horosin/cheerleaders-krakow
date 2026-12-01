import { Action, PodiumPhoto, TextLink } from "@/components/club-ui"
import { getHomePage, getSiteConfig } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const title = "Dołącz do nas"
export const metadata = pageMetadata({
  title,
  description: "Sprawdź, jak zapisać się na trening cheerleadingu w Krakowie i jak skontaktować się z klubem.",
  path: "/dolacz/",
})

function approvedNotice(value?: string) {
  const url = value?.trim()
  if (url && /^\/(?!\/)/.test(url) && !url.includes("\\")) return url
  if (url && URL.canParse(url) && new URL(url).protocol === "https:") return url
}

function SignupDetail({ label, missing, children }: { label: string; missing: boolean; children?: React.ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {children}
        {missing && <div className="join-unconfirmed"><span>Do potwierdzenia przez klub</span><TextLink href="/kontakt/">Zapytaj klub<span className="sr-only"> o {label.toLowerCase()}</span></TextLink></div>}
      </dd>
    </div>
  )
}

export default function JoinPage() {
  const { ctaBand, recruitment, teamsSection } = getHomePage()
  const { contact, socials } = getSiteConfig()
  const instagram = socials?.find((profile) => profile.label.toLowerCase() === "instagram")
  const teams = teamsSection.teams ?? []
  const cost = recruitment?.firstClassCost?.trim()
  const notice = approvedNotice(recruitment?.dataNoticeUrl)
  const ages = teams.filter((team) => team.age?.trim())
  const schedules = teams.filter((team) => team.schedule?.trim())

  return (
    <main className="club-warm club-join-page">
      <section className="club-join-hero">
        <div className="club-wrap club-join-hero-grid">
          <div className="club-join-copy">
            <p className="club-hero-category">Treningi cheerleadingu</p>
            <h1 className="club-display">{title}</h1>
            <p className="club-lead">{ctaBand.description}</p>
            <dl className="join-signup-details">
              <SignupDetail label="Wiek uczestników" missing={!teams.length || ages.length !== teams.length}>
                {ages.map((team) => <p key={team.name}>{team.name}: {team.age}</p>)}
              </SignupDetail>
              <SignupDetail label="Harmonogram grup" missing={!teams.length || schedules.length !== teams.length}>
                {schedules.map((team) => <p key={team.name}>{team.name}: {team.schedule}</p>)}
              </SignupDetail>
              <SignupDetail label="Koszt pierwszego treningu" missing={!cost}>{cost}</SignupDetail>
            </dl>
            <div className="club-action-row">
              {notice ? <Action href={ctaBand.primaryCta.href}>{ctaBand.primaryCta.label}</Action> :
                <>
                  <button className="club-action" type="button" disabled>{ctaBand.primaryCta.label}</button>
                  <TextLink href="/kontakt/">Zadzwoń lub napisz</TextLink>
                </>}
            </div>
            <p className="club-small join-form-note">
              Formularz Google Forms.{" "}
              {notice ? <a href={notice}>Informacja o przetwarzaniu danych</a> : "Zapisy przez formularz ruszą, gdy klub udostępni zatwierdzoną informację o przetwarzaniu danych."}
            </p>
          </div>
          <div className="club-join-photo"><PodiumPhoto kind="rekrutacja" priority /></div>
        </div>
      </section>

      <section className="club-wrap club-section join-guide" id="pierwszy-trening" aria-labelledby="join-guide-title">
        <div className="join-steps">
          <h2 className="club-heading" id="join-guide-title">Jak zacząć?</h2>
          <ol role="list">
            <li><span aria-hidden="true">01</span><div><h3>{notice ? "Wypełnij formularz" : "Skontaktuj się z klubem"}</h3><p>{notice ? "Po wysłaniu zgłoszenia następnym krokiem jest kontakt z klubem, żeby ustalić grupę i termin pierwszego treningu." : "Zapytaj klub, jak zgłosić się na pierwszy trening."}</p></div></li>
            <li><span aria-hidden="true">02</span><div><h3>Zapytaj o grupę</h3><p>{recruitment?.age || "Skontaktuj się z nami, żeby potwierdzić wiek przyjmowanych osób i dobrać grupę."}</p><TextLink href="/zespoly/">Poznaj zespoły</TextLink></div></li>
            <li><span aria-hidden="true">03</span><div><h3>Ustal pierwszy trening</h3><p>{recruitment?.firstClass || "Przed przyjściem skontaktuj się z nami, żeby ustalić termin i dowiedzieć się, co zabrać na pierwsze zajęcia."}</p>{instagram && <TextLink href={instagram.href}>Terminy castingów na Instagramie</TextLink>}</div></li>
          </ol>
        </div>
        <aside className="join-practical">
          <h2>Gdzie trenujemy?</h2>
          <address>
            {contact?.addressLines?.map((line) => <span key={line}>{line.replace(/^Treningi:\s*/i, "")}</span>)}
            <span>Sala gimnastyczna</span>
          </address>
          {recruitment?.visitingHours?.trim() && <><h3>Kontakt na sali</h3><p>{recruitment.visitingHours}</p></>}
          <TextLink href="/kontakt/">Zadzwoń lub napisz</TextLink>
        </aside>
      </section>
    </main>
  )
}
