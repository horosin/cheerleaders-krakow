import { ArrowDownRight } from "lucide-react"
import { Action, PodiumPhoto, TextLink } from "@/components/club-ui"
import { getHomePage, getSiteConfig } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const title = "Dołącz do nas"
export const metadata = pageMetadata({
  title,
  description: "Sprawdź, jak zapisać się na trening cheerleadingu w Krakowie i jak skontaktować się z klubem.",
  path: "/dolacz/",
})

export default function JoinPage() {
  const { ctaBand, recruitment, teamsSection } = getHomePage()
  const { contact, socials } = getSiteConfig()
  const instagram = socials?.find((profile) => profile.label.toLowerCase() === "instagram")
  const teams = teamsSection.teams ?? []
  const cost = recruitment?.firstClassCost?.trim()
  const hasGroupDetails = teams.some((team) => team.age?.trim() || team.schedule?.trim())
  const hasMissingDetails = !cost || !teams.length || teams.some((team) => !team.age?.trim() || !team.schedule?.trim())
  const unconfirmed = "Do potwierdzenia przez klub"

  return (
    <main>
      <section className="club-join-hero">
        <div className="club-wrap club-join-hero-grid">
          <div className="club-join-copy">
            <p className="club-kicker"><ArrowDownRight size={17} aria-hidden="true" /> Treningi cheerleadingu</p>
            <h1 className="club-display">{title}</h1>
            <p className="club-lead">{ctaBand.description}</p>
            <div className="club-action-row">
              <Action href={ctaBand.primaryCta.href}>{ctaBand.primaryCta.label}</Action>
              {hasMissingDetails
                ? <TextLink href="/kontakt/">Zapytaj klub</TextLink>
                : <TextLink href="#pierwszy-trening">Pierwszy trening</TextLink>}
            </div>
          </div>
          <div className="club-join-photo"><PodiumPhoto kind="rekrutacja" priority /></div>
        </div>
      </section>

      <section className="club-wrap club-section join-guide" id="pierwszy-trening" aria-labelledby="join-guide-title">
        <div className="join-steps">
          <h2 className="club-heading" id="join-guide-title">Jak zacząć?</h2>
          <ol role="list">
            <li><span aria-hidden="true">01</span><div><h3>Wypełnij formularz</h3><p>Po wysłaniu zgłoszenia następnym krokiem jest kontakt z klubem, żeby ustalić grupę i termin pierwszego treningu.</p></div></li>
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
          <h3>Koszt pierwszego treningu</h3>
          <p>{cost || unconfirmed}</p>
          <h3>Wiek i harmonogram grup</h3>
          {hasGroupDetails ? (
            <dl className="join-group-details">
              {teams.map((team) => (
                <div key={team.name}>
                  <dt>{team.name}</dt>
                  <dd>Wiek: {team.age?.trim() || unconfirmed}</dd>
                  <dd>Treningi: {team.schedule?.trim() || unconfirmed}</dd>
                </div>
              ))}
            </dl>
          ) : <p>{unconfirmed}</p>}
          {recruitment?.visitingHours && <><h3>Kontakt na sali</h3><p>{recruitment.visitingHours}</p><p className="club-small">Godziny, w których można zapytać o zapisy podczas zajęć.</p></>}
          {!hasMissingDetails && <TextLink href="/kontakt/">Zadzwoń lub napisz</TextLink>}
        </aside>
      </section>
    </main>
  )
}
