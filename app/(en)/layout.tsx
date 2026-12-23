import { SiteLayout } from "@/app/site-layout"

export { metadata } from "@/app/site-layout"

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>
}
