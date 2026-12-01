import { PageIntro } from "@/components/club-ui"

type SimplePageProps = {
  title: string
  bodyHtml: string
}

export function SimplePage({ title, bodyHtml }: SimplePageProps) {
  return (
    <main>
      <PageIntro title={title} />
      <section className="club-wrap club-section no-top-space">
        <div className="prose club-prose max-w-[70ch]" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </section>
    </main>
  )
}
