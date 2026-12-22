import { PageIntro } from "@/components/section-heading"
import { FundingCard } from "@/components/cards"
import { getFunding, getFundingIndex } from "@/lib/content"

export function generateMetadata() {
  const { title, description } = getFundingIndex()
  return { title: `${title} | Cheerleaders Kraków`, description }
}

export default function FundingPage() {
  const fundingIndex = getFundingIndex()
  const grants = getFunding()

  return (
    <main>
      <PageIntro {...fundingIndex} />

      <section className="site-wrap max-w-5xl divide-y py-6">
        {grants.map((grant) => (
          <FundingCard key={`${grant.organization}-${grant.title}`} {...grant} />
        ))}
      </section>
    </main>
  )
}
