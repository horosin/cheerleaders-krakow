import { Action, PageIntro } from "@/components/club-ui"

export default function NotFound() {
  return (
    <main>
      <PageIntro title="Nie znaleziono strony" description="Sprawdź adres lub wróć na stronę główną.">
        <div className="club-action-row"><Action href="/">Strona główna</Action></div>
      </PageIntro>
    </main>
  )
}
