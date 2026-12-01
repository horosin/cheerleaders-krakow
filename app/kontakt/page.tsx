import { Action, PageIntro, TextLink } from "@/components/club-ui"
import { getSiteConfig } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const site = getSiteConfig()
export const metadata = pageMetadata({ title: "Kontakt", description: "Telefon, e-mail i adres sali treningowej Cheerleaders Kraków.", path: "/kontakt/" })

export default function ContactPage() {
  const { email, phone, addressLines } = site.contact ?? {}
  return (
    <main>
      <PageIntro title="Kontakt" description={site.title} />
      <div className="club-wrap club-section club-contact no-top-space">
        <section>
          <h2>Telefon i e-mail</h2>
          <address>
            {phone && <TextLink href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</TextLink>}
            {email && <TextLink href={`mailto:${email}`}>{email}</TextLink>}
          </address>
        </section>
        <section>
          <h2>Gdzie trenujemy?</h2>
          <address>{addressLines?.map((line) => <span key={line}>{line.replace(/^Treningi:\s*/i, "")}</span>)}</address>
          {addressLines?.length > 0 && <TextLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLines.join(" ").replace(/^Treningi:\s*/i, ""))}`}>Otwórz mapę</TextLink>}
        </section>
        <section>
          <h2>Zapisy na treningi</h2>
          <Action href="/dolacz/">Jak dołączyć</Action>
        </section>
      </div>
    </main>
  )
}
