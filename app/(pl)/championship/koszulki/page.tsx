import { ShirtsPage, getShirtsMetadata } from "@/components/championship/shirts-page"

export function generateMetadata() {
  return getShirtsMetadata("pl")
}

export default function Page() {
  return <ShirtsPage lang="pl" />
}
