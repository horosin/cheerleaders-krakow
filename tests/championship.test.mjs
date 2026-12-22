import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import test from "node:test"
import matter from "gray-matter"

const directory = new URL("../content/championship/", import.meta.url)
const publicRoot = new URL("../public/", import.meta.url)

function calendarDate(value) {
  // A future edition can be drafted before its dates are known.
  if (!value) return null
  // Pages CMS can write either quoted strings or YAML dates.
  const date = value instanceof Date ? value.toISOString().slice(0, 10) : value
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/)
  assert.equal(new Date(date).toISOString().slice(0, 10), date)
  return date
}

for (const file of readdirSync(directory).filter((name) => name.endsWith(".md"))) {
  test(`${file} has matching PL and EN dates and usable competition links`, () => {
    const { data } = matter(readFileSync(new URL(file, directory), "utf8"))
    for (const key of ["dateStart", "dateEnd"]) {
      const pl = calendarDate(data.pl[key])
      const en = calendarDate(data.en[key])
      if (pl && en) assert.equal(pl, en, `Different PL and EN values for ${key}`)
    }

    for (const [info, registration] of [
      [data.redirectUrl, data.registrationUrl],
      [data.englishUrl, data.englishRegistrationUrl],
    ]) {
      if (info && registration) {
        assert.notEqual(new URL(info).href, new URL(registration).href, "Duplicate entry and event links")
      }
    }

    for (const page of [data.pl, data.en]) {
      const start = calendarDate(page.dateStart)
      const end = calendarDate(page.dateEnd)
      if (start && end) assert.ok(start <= end, "Competition ends before it starts")

      const cards = page.sections?.files?.cards ?? []
      for (const item of [...(page.ctas ?? []), ...cards]) {
        const href = item.file?.trim() || item.href?.trim()
        if (href?.startsWith("/uploads/")) {
          assert.ok(existsSync(new URL(href.slice(1), publicRoot)), `Missing ${href}`)
        }
      }
    }
  })
}
