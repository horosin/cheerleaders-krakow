import Link from "next/link"
import "@fontsource-variable/dm-sans"
import "./globals.css"

import { IntroRibbon } from "@/components/club-ribbon"
import { Button } from "@/components/ui/button"
import { routes } from "@/lib/i18n"

export const metadata = { title: "404 | Cheerleaders Kraków" }

// GitHub Pages serves one error document for all languages.
export default function GlobalNotFound() {
  return (
    <html lang="pl">
      <body className="font-sans antialiased">
        <main className="ribbon-panel club-hero my-(--edge) min-h-[calc(100dvh-2*var(--edge))]">
          <IntroRibbon />
          <div className="site-wrap section-pad text-center">
            <p className="eyebrow">Cheerleaders Kraków</p>
            <h1 className="display-title my-6 text-primary">404</h1>
            <p className="text-xl font-bold">Nie znaleźliśmy tej strony.</p>
            <p lang="en" className="mt-1 text-muted-foreground">We couldn’t find this page.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href={routes.home.pl} hrefLang="pl">Strona główna</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={routes.home.en} lang="en" hrefLang="en">English homepage</Link>
              </Button>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
