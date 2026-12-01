export const analyticsPreference = "club-analytics"

function withoutSearch(value: string) {
  try {
    const { origin, pathname } = new URL(value)
    return origin + pathname
  } catch {
    return ""
  }
}

export function analyticsPageView(preference: string | null, href: string, title: string, referrer: string) {
  if (preference !== "yes") return undefined
  return {
    page_path: new URL(href).pathname,
    page_location: withoutSearch(href),
    page_title: title,
    page_referrer: withoutSearch(referrer),
  }
}
