import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"
import { FundingCard } from "@/components/cards"
import { getFunding, getFundingIndex } from "@/lib/content"
import { pageMetadata } from "@/lib/site-url"

export function generateMetadata() {
  const { title, description } = getFundingIndex()
  return pageMetadata({ lang: "pl", path: "/finansowanie/", title, description })
}

export default function FundingPage() {
  const fundingIndex = getFundingIndex()
  const grants = getFunding()

  return (
    <main>
      <BreadcrumbData lang="pl" title={fundingIndex.title} />
      <PageIntro {...fundingIndex} />

      <section className="site-wrap max-w-5xl divide-y py-6">
        {grants.map((grant) => (
          <FundingCard key={`${grant.organization}-${grant.title}`} {...grant} />
        ))}
      </section>
    </main>
  )
}
