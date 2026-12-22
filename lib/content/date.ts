const monthShort = [
  "Sty",
  "Lut",
  "Mar",
  "Kwi",
  "Maj",
  "Cze",
  "Lip",
  "Sie",
  "Wrz",
  "Paź",
  "Lis",
  "Gru",
]

export function getShortDateParts(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return null
  }
  return {
    iso: date.toISOString().slice(0, 10),
    day: date.getUTCDate(),
    month: monthShort[date.getUTCMonth()],
    year: date.getUTCFullYear(),
  }
}

export function formatDateShort(dateString: string) {
  const parts = getShortDateParts(dateString)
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
