import { Action, PageIntro } from "@/components/club-ui"
import { getHomePage } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const { teamsSection } = getHomePage()
export const metadata = pageMetadata({ title: teamsSection.title, description: teamsSection.subtitle, path: "/zespoly/" })

export default function TeamsPage() {
  return (
    <main>
      <PageIntro title={teamsSection.title} description={teamsSection.subtitle} eyebrow={teamsSection.eyebrow} />
      <section className="club-wrap club-section no-top-space" aria-label="Lista zespołów">
        <ul className="club-roster" role="list">
          {teamsSection.teams.map((team) => (
            <li key={team.name}>
              <h2>{team.name}</h2>
              <dl>
                <div><dt>Trenerka</dt><dd>{team.coach.trim()}</dd></div>
                {team.age && <div><dt>Wiek</dt><dd>{team.age}</dd></div>}
                {team.schedule && <div><dt>Treningi</dt><dd>{team.schedule}</dd></div>}
              </dl>
            </li>
          ))}
        </ul>
        <div className="club-roster-cta"><Action href="/dolacz/">Jak dołączyć do zespołu</Action></div>
      </section>
    </main>
  )
}
