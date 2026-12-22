import { SiteLayout } from "@/app/site-layout"
import { sharingMetadata } from "@/lib/site-url"

export const metadata = {
  ...sharingMetadata("pl"),
  title: "Cheerleaders Kraków",
  description: "Poznaj zespoły Cheerleaders Kraków, zobacz występy i dołącz do treningów. Sprawdź wyniki i informacje o Międzynarodowych Mistrzostwach Cheerleadingu w Krakowie.",
}

export default function PolishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="pl">{children}</SiteLayout>
}
