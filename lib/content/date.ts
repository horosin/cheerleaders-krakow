function dateFormatter(locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function getPolishDateParts(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return null
  }
  // Include the day so that Polish month names are inflected correctly.
  const parts = dateFormatter("pl-PL").formatToParts(date)
  return {
    day: date.getUTCDate(),
    month: parts.find(part => part.type === "month")?.value,
    year: date.getUTCFullYear(),
  }
}

export function formatDateLong(dateString: string, locale: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return dateString
  }
  return dateFormatter(locale).format(date)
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

  return dateFormatter(locale).formatRange(startDate, endDate)
}
