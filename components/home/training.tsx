import { ClubRibbon } from "@/components/club-ribbon"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import type { getHomePage } from "@/lib/content"
import type { SiteConfig } from "@/lib/content/types"
import { routes, type Locale } from "@/lib/i18n"

type TrainingProps = {
  lang: Locale
  signup: ReturnType<typeof getHomePage>["ctaBand"]
  contact: SiteConfig["contact"]
}

export function Training({ lang, signup, contact }: TrainingProps) {
  const { trainingVenue, mapUrl } = contact
  const pl = lang === "pl"
  const questions = [
    {
      title: pl ? "Kto może dołączyć?" : "Who can join?",
      answer: signup.audience,
      href: "#teams",
      label: pl ? "Poznaj zespoły" : "Meet the teams",
    },
    {
      title: pl ? "Co ćwiczymy?" : "What will I learn?",
      answer: signup.practice,
      href: routes.videos[lang],
      label: pl ? "Zobacz występy" : "Watch videos",
    },
    {
      title: pl ? "Gdzie trenujemy?" : "Where do you train?",
      answer: trainingVenue && <>{trainingVenue.name}<br />{trainingVenue.address}</>,
      href: mapUrl,
      label: pl ? "Pokaż na mapie" : "View on map",
    },
  ].filter(question => question.answer)

  return (
    <section id="kontakt" aria-labelledby="signup-title" className="mt-(--edge)">
      <div className="ribbon-panel join-panel section-pad text-white">
        <ClubRibbon side="left" className="-bottom-12 -left-[5%] lg:bottom-0" />
        <ClubRibbon side="right" className="-top-12 -right-[5%] lg:top-0" />
        <div className="site-wrap text-center">
          <h2 id="signup-title" className="section-title">{signup.title}</h2>
          <p className="mx-auto mt-5 mb-7 max-w-xl text-lg leading-relaxed text-balance">
            {signup.description}
          </p>
          <div className="mx-auto flex flex-wrap justify-center gap-3 max-sm:max-w-xs max-sm:[&_a]:w-full">
            <Button asChild variant="inverse" size="lg">
              <a href={signup.primaryCta.href} hrefLang="pl">
                {signup.primaryCta.label}
                <Icon name="arrow_outward" className="size-5" />
              </a>
            </Button>
            <Button asChild size="lg" className="border-white/80 focus-visible:outline-white">
              <a href={signup.secondaryCta.href}>
                {signup.secondaryCta.label}
                <Icon name="mail" className="size-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
      {questions.length > 0 && (
        <div className="site-wrap grid divide-y border-b py-2 md:auto-cols-fr md:grid-flow-col md:divide-x md:divide-y-0 md:py-10 lg:py-12">
          {questions.map(({ title, answer, href, label }) => (
            <div key={title} className="flex flex-col items-start py-5 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-10">
              <h3 className="text-xl font-bold tracking-tight text-balance lg:text-2xl">{title}</h3>
              <p className="mt-2 mb-1 leading-relaxed text-pretty text-muted-foreground">{answer}</p>
              {href && (
                <a className="text-link mt-auto" href={href}>
                  {label}
                  <Icon name={href.startsWith("https:") ? "arrow_outward" : "arrow_forward"} className="size-4" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
