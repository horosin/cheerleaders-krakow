import { BrandPage, getBrandMetadata } from "@/components/brand-page"

export function generateMetadata() {
  return getBrandMetadata("pl")
}

export default function Page() {
  return <BrandPage lang="pl" />
}
