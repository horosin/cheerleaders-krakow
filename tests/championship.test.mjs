import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import test from "node:test"
import matter from "gray-matter"

const directory = new URL("../content/championship/", import.meta.url)
const publicRoot = new URL("../public/", import.meta.url)

function calendarDate(value) {
  // Pages CMS can write either quoted strings or YAML dates.
  const date = value instanceof Date ? value.toISOString().slice(0, 10) : value
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/)
  assert.equal(new Date(date).toISOString().slice(0, 10), date)
  return date
}

for (const file of readdirSync(directory).filter((name) => name.endsWith(".md"))) {
  test(`${file} has matching PL and EN dates and usable competition links`, () => {
    const { data } = matter(readFileSync(new URL(file, directory), "utf8"))
    assert.equal(file, `${data.slug}.md`)
    const start = calendarDate(data.pl.dateStart)
    const end = calendarDate(data.pl.dateEnd || data.pl.dateStart)
    assert.ok(start <= end, "Competition ends before it starts")
    assert.equal(calendarDate(data.en.dateStart), start)
    assert.equal(calendarDate(data.en.dateEnd || data.en.dateStart), end)

    for (const [info, registration] of [
      [data.redirectUrl, data.registrationUrl],
      [data.englishUrl, data.englishRegistrationUrl],
    ]) {
      if (info && registration) {
        assert.notEqual(new URL(info).href, new URL(registration).href, "Duplicate entry and event links")
      }
    }

    for (const page of [data.pl, data.en]) {
      const cards = page.sections?.files?.cards ?? []
      for (const item of [...(page.ctas ?? []), ...cards]) {
        const href = item.file ?? item.href
        assert.ok(href && href !== "#", "Missing competition link")
        if (href.startsWith("/uploads/")) {
          assert.ok(existsSync(new URL(href.slice(1), publicRoot)), `Missing ${href}`)
        }
      }
    }
  })
}
