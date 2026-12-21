import { PageIntro } from "@/components/section-heading"

type SimplePageProps = {
  title: string
  bodyHtml: string
}

export function SimplePage({ title, bodyHtml }: SimplePageProps) {
  return (
    <main>
      <PageIntro title={title} />
      <section className="site-wrap section-pad max-w-3xl">
        <div className="prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </section>
    </main>
  )
}
