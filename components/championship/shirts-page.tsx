import { PageIntro } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"
import { getShirts, getSiteConfig } from "@/lib/content"
import { routes, type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/site-url"
import { ShirtOrder } from "./shirt-order"

export function getShirtsMetadata(lang: Locale) {
  const { title, description } = getShirts(lang)
  return pageMetadata({ lang, path: routes.shirts, title, description })
}

export function ShirtsPage({ lang }: { lang: Locale }) {
  const shirts = getShirts(lang)
  return (
    <main>
      <BreadcrumbData lang={lang} title={shirts.title} />
      <PageIntro compact eyebrow="International Cheerleading Championship" {...shirts} />
      <ShirtOrder lang={lang} shirts={shirts} recipient={getSiteConfig(lang).contact.email} />
    </main>
  )
}
