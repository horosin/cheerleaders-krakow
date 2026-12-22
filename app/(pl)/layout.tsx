import { SiteLayout } from "@/app/site-layout"

export const metadata = {
  title: "Cheerleaders Kraków",
  description: "Elegancja, pasja i przyjaźń. Cheerleaders Kraków to stowarzyszenie cheerleadingu w Krakowie.",
}

export default function PolishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="pl">{children}</SiteLayout>
}
