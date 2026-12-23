import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"

type SimplePageProps = {
  title: string
  bodyHtml: string
}

export function SimplePage({ title, bodyHtml }: SimplePageProps) {
  return (
    <main>
      <BreadcrumbData lang="pl" title={title} />
      <PageIntro title={title} compact />
      <section className="site-wrap reading">
        <div className="prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </section>
    </main>
  )
}
