import { ShirtsPage, getShirtsMetadata } from "@/components/championship/shirts-page"

export function generateMetadata() {
  return getShirtsMetadata("en")
}

export default function Page() {
  return <ShirtsPage lang="en" />
}
