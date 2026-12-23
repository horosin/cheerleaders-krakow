import { Icon } from "@/components/icon"
import { PageIntro, SectionHeading } from "@/components/section-heading"
import { BreadcrumbData } from "@/components/structured-data"
import { getBrandPage, getHomePage, getSiteConfig } from "@/lib/content"
import { routes, type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/site-url"

export function getBrandMetadata(lang: Locale) {
  const { title, description } = getBrandPage(lang)
  return pageMetadata({ lang, path: routes.brand, title, description })
}

export function BrandPage({ lang }: { lang: Locale }) {
  const brand = getBrandPage(lang)
  const site = getSiteConfig(lang)
  const { teams, hero } = getHomePage(lang)
  const marks = [{ name: site.title, logo: site.logo }, ...teams]

  return (
    <main>
      <BreadcrumbData lang={lang} title={brand.title} />
      <PageIntro {...brand} />
      <section className="site-wrap section-pad">
        <SectionHeading {...brand.guidelines} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {marks.map(({ name, logo }) => logo && (
            <a
              key={name}
              href={logo}
              download
              className="group flex flex-col rounded-xl border p-4 hover:border-primary first:sm:max-lg:col-span-2"
            >
              <div className="flex h-36 items-center justify-center">
                <img src={logo} alt="" className="h-28 w-[85%] object-contain" />
              </div>
              <div className="mt-4 flex grow items-center justify-between gap-2 border-t pt-4 text-sm font-bold group-hover:text-primary">
                {name}
                <span className="flex shrink-0 items-center gap-2 text-primary">
                  <span className="sr-only">{lang === "pl" ? "Pobierz logo" : "Download logo"}</span>
                  {logo.split(".").pop()?.toUpperCase()}
                  <Icon name="download" className="size-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="site-wrap section-pad border-t">
        <SectionHeading {...brand.paletteIntro} />
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-5">
          {brand.palette.map(({ name, hex, rgb }) => (
            <div key={hex}>
              <div style={{ backgroundColor: hex }} className="mb-4 h-24 rounded-xl" />
              <h3 className="font-bold">{name}</h3>
              <p className="text-sm text-muted-foreground">{hex}</p>
              <p className="text-sm text-muted-foreground">RGB {rgb}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background-soft">
        <div className="site-wrap section-pad">
          <SectionHeading {...brand.typography} />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="eyebrow mb-4">{brand.typography.headingFont}</h3>
              <p className="section-title">{hero.title}</p>
            </div>
            <div>
              <h3 className="eyebrow mb-4">{brand.typography.bodyFont}</h3>
              <p className="max-w-sm text-lg leading-relaxed">{hero.subtitle}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
