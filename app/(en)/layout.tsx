import { SiteLayout } from "@/app/site-layout"
import { sharingMetadata } from "@/lib/site-url"

export const metadata = {
  ...sharingMetadata("en"),
  title: "Cheerleaders Kraków",
  description: "Meet our teams, watch performances and find out how to join a practice or enter the International Cheerleading Championship in Kraków.",
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>
}
