export function getPolishDateParts(dateString: string, month: "short" | "long" = "long") {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return null
  }
  // Include the day so that Polish month names are inflected correctly.
  const parts = new Intl.DateTimeFormat("pl-PL", {
    day: "numeric", month, year: "numeric", timeZone: "UTC",
  }).formatToParts(date)
  return {
    day: date.getUTCDate(),
    month: parts.find(part => part.type === "month")?.value,
    year: date.getUTCFullYear(),
  }
}

export function formatDateShort(dateString: string) {
  const parts = getPolishDateParts(dateString, "short")
  if (!parts) {
    return dateString
  }
  return `${parts.day} ${parts.month} ${parts.year}`
}

export function formatDateLong(dateString: string, locale: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return dateString
  }
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export function formatDateRange(
  start: string,
  end: string,
  locale: string
) {
  const startDate = new Date(start)
  const endDate = new Date(end)
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return `${start} - ${end}`
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).formatRange(startDate, endDate)
}
