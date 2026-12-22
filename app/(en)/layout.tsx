import { SiteLayout } from "@/app/site-layout"

export const metadata = {
  title: "Cheerleaders Kraków",
  description: "Meet our cheerleading teams in Nowa Huta, see them perform and find out how to join a practice or enter the International Cheerleading Championship in Kraków.",
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>
}
