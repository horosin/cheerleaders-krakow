import { PageIntro } from "@/components/section-heading"

type SimplePageProps = {
  title: string
  bodyHtml: string
}

export function SimplePage({ title, bodyHtml }: SimplePageProps) {
  return (
    <main>
      <PageIntro title={title} compact />
      <section className="site-wrap reading">
        <div className="prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </section>
    </main>
  )
}
