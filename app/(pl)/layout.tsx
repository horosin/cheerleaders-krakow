import { SiteLayout } from "@/app/site-layout"

export { metadata } from "@/app/site-layout"

export default function PolishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="pl">{children}</SiteLayout>
}
