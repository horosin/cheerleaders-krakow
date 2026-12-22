import { BrandPage, getBrandMetadata } from "@/components/brand-page"

export function generateMetadata() {
  return getBrandMetadata("en")
}

export default function Page() {
  return <BrandPage lang="en" />
}
