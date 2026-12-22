import { PageIntro } from "@/components/section-heading"
import { FundingCard } from "@/components/cards"
import { getFunding, getFundingIndex } from "@/lib/content"

export default function FundingPage() {
  const fundingIndex = getFundingIndex()
  const grants = getFunding()

  return (
    <main>
      <PageIntro {...fundingIndex} />

      <section className="section-pad">
        <div className="site-wrap max-w-5xl">
          {grants.map((grant) => (
            <FundingCard key={`${grant.organization}-${grant.title}`} {...grant} />
          ))}
        </div>
      </section>
    </main>
  )
}
