import { HomePage } from "@/components/home/home-page"
import { routes } from "@/lib/i18n"
import { alternates } from "@/lib/site-url"

export const metadata = { alternates: alternates(routes.home, "en") }

export default function Page() {
  return <HomePage lang="en" />
}
