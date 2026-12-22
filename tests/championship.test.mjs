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
  test(`${file} has shared dates and usable PL and EN competition links`, () => {
    const { data } = matter(readFileSync(new URL(file, directory), "utf8"))
    const start = calendarDate(data.dateStart)
    const end = calendarDate(data.dateEnd)
    if (start && end) assert.ok(start <= end, "Competition ends before it starts")

    for (const lang of ["pl", "en"]) {
      const page = data.details[lang]
      assert.ok(page.title.trim(), `Missing ${lang} title`)
      assert.equal(page.dateStart, undefined)
      assert.equal(page.dateEnd, undefined)
      const { redirectUrl, registrationUrl } = page
      for (const url of [redirectUrl, registrationUrl]) {
        if (url) assert.equal(new URL(url).protocol, "https:")
      }
      if (redirectUrl && registrationUrl) {
        assert.notEqual(new URL(redirectUrl).href, new URL(registrationUrl).href, "Duplicate entry and event links")
      }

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
