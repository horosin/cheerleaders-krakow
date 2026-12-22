export function toAbsoluteUrl(pathname: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL
  const base = siteUrl || "https://cheerleaders-krakow.pl"
  return `${base.replace(/\/+$/, "")}${pathname}`
}
