import assert from "node:assert/strict"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, test } from "node:test"

const originalDirectory = process.cwd()
const fixtureDirectory = mkdtempSync(join(tmpdir(), "cheer-content-"))
const contentDirectory = join(fixtureDirectory, "content")
mkdirSync(join(contentDirectory, "news"), { recursive: true })
process.chdir(fixtureDirectory)

after(() => {
  process.chdir(originalDirectory)
  rmSync(fixtureDirectory, { recursive: true, force: true })
})

test("a future featured event uses its configured content with quoted or unquoted YAML dates", async () => {
  const { getFeaturedEvent, getHomePage } = await import("../lib/content/index")
  for (const date of ["2099-03-07", '"2099-03-07"']) {
    writeFileSync(join(contentDirectory, "home.md"), `---
eventHighlight:
  title: Wiosenne zawody
  date: ${date}
  venue: Hala sportowa
  primaryCta:
    label: Zapisy
    href: /championship/
---
`)
    const home = getHomePage()
    const event = getFeaturedEvent(home, "2099-03-06")
    assert.ok(event)
    assert.equal(event?.date, "2099-03-07")
    assert.equal(event.title, "Wiosenne zawody")
    assert.equal(event.venue, "Hala sportowa")
    assert.equal(event.primaryCta.href, "/championship/")
    assert.equal(getFeaturedEvent(home, "2099-03-07"), event)
    assert.equal(getFeaturedEvent(home, "2099-03-08"), undefined)
  }
})

test("news dates are calendar strings and sort across YAML representations", async () => {
  const { getAllNewsPosts, getNewsPostBySlug } = await import("../lib/content/index")
  for (const [slug, date] of [
    ["a-starsze", '"2025-11-03"'],
    ["b-nowsze", "2026-02-01"],
    ["c-posrodku", '"2026-01-03"'],
  ]) {
    writeFileSync(join(contentDirectory, "news", `${slug}.md`), `---\ntitle: Wpis\ndate: ${date}\n---\nTreść\n`)
  }

  assert.equal(getNewsPostBySlug("b-nowsze")?.date, "2026-02-01")
  assert.deepEqual(getAllNewsPosts().map(({ date }) => date), ["2026-02-01", "2026-01-03", "2025-11-03"])
})

test("impossible calendar dates are rejected before YAML can roll them forward", async () => {
  const { getFeaturedEvent, getHomePage, getNewsPostBySlug } = await import("../lib/content/index")
  for (const date of ["2099-02-29", '"2099-02-29"', "2099-04-31", '"2099-04-31"']) {
    writeFileSync(join(contentDirectory, "home.md"), `---\neventHighlight:\n  date: ${date}\n---\n`)
    writeFileSync(join(contentDirectory, "news", "bledna.md"), `---\ndate: ${date}\n---\n`)
    const home = getHomePage()
    assert.equal(home.eventHighlight.date, "")
    assert.equal(getFeaturedEvent(home, "2099-01-01"), undefined)
    assert.equal(getNewsPostBySlug("bledna")?.date, "")
  }
})
