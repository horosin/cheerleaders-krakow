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
  const { ctaBand, recruitment } = getHomePage()
  const { contact, socials } = getSiteConfig()
  const instagram = socials?.find((profile) => profile.label.toLowerCase() === "instagram")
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
              <TextLink href="#pierwszy-trening">Pierwszy trening</TextLink>
            </div>
          </div>
          <div className="club-join-photo"><PodiumPhoto kind="rekrutacja" priority /></div>
        </div>
      </section>

      <section className="club-wrap club-section join-guide" id="pierwszy-trening" aria-labelledby="join-guide-title">
        <div className="join-steps">
          <h2 className="club-heading" id="join-guide-title">Jak zacząć?</h2>
          <ol role="list">
            <li><span aria-hidden="true">01</span><div><h3>Wypełnij formularz</h3><p>Wyślij zgłoszenie przez formularz zapisów.</p><TextLink href={ctaBand.primaryCta.href}>Otwórz formularz</TextLink></div></li>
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
          {recruitment?.visitingHours && <><h3>Kontakt na sali</h3><p>{recruitment.visitingHours}</p><p className="club-small">Godziny, w których można zapytać o zapisy podczas zajęć.</p></>}
          <TextLink href="/kontakt/">Zadzwoń lub napisz</TextLink>
        </aside>
      </section>
    </main>
  )
}
