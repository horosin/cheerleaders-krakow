import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import test from "node:test"
import matter from "gray-matter"

const config = readFileSync(new URL("../.pages.yml", import.meta.url), "utf8")
const { data: cms } = matter(`---\n${config}\n---`)
const locales = cms.i18n.locales.map(({ code }) => code)

function frontmatter(file) {
  return matter(readFileSync(new URL(`../content/${file}.md`, import.meta.url), "utf8")).data
}

test("Pages CMS keeps Polish publishing independent of the bilingual pages", () => {
  assert.equal(cms.i18n.default, "pl")
  assert.deepEqual(locales, ["pl", "en"])
  const entries = Object.fromEntries(cms.content.map((entry) => [entry.name, entry]))
  for (const name of ["site_settings", "home", "brand", "championship"]) {
    assert.equal(entries[name].i18n.scheme, "fields", name)
  }
  for (const name of ["news_posts", "association_pages", "other_pages"]) {
    assert.equal(entries[name].i18n, undefined, name)
  }
  const details = entries.championship.fields.find(({ name }) => name === "details")
  assert.equal(details.localized, true)
  assert.equal(details.required, true)
})

// A locale map without a matching CMS setting can be overwritten by the editor.
function checkFields(fields, data, path) {
  for (const field of fields) {
    const value = data[field.name]
    const key = `${path}.${field.name}`
    if (value == null) {
      assert.ok(!field.required, key)
      continue
    }

    const localized = locales.some((lang) => Object.hasOwn(value, lang))
    assert.equal(localized, !!field.localized, key)
    for (const lang of localized ? locales : [null]) {
      const current = lang ? value[lang] : value
      const name = lang ? `${key}.${lang}` : key
      if (field.required) assert.ok(current, name)
      if (!field.fields || current == null) continue
      for (const item of field.list ? current : [current]) checkFields(field.fields, item, name)
    }
  }
}

for (const entry of cms.content.filter((entry) => entry.type === "file" && entry.i18n)) {
  test(`${entry.path} matches the localized fields in Pages CMS`, () => {
    const { data } = matter(readFileSync(new URL(`../${entry.path}`, import.meta.url), "utf8"))
    checkFields(entry.fields, data, entry.path)
  })
}

test("Pages CMS shares the championship photo and localizes the invitation and media link", () => {
  const { fields } = cms.content.find(({ name }) => name === "championship")
  const photo = fields.find(({ name }) => name === "promoImage")
  assert.equal(photo.type, "image")
  assert.ok(!photo.localized)
  const details = fields.find(({ name }) => name === "details")
  for (const key of ["promoText", "mediaUrl"]) {
    assert.ok(details.fields.some(({ name }) => name === key), key)
  }
  const home = cms.content.find(({ name }) => name === "home")
  const highlight = home.fields.find(({ name }) => name === "eventHighlight")
  assert.equal(highlight.localized, true)
  assert.ok(highlight.fields.some(({ name }) => name === "mediaLabel"))
})

test("Editors can update search descriptions and the bilingual training answers", () => {
  const entries = Object.fromEntries(cms.content.map(entry => [entry.name, entry]))
  const field = (parent, name) => parent.fields.find(item => item.name === name)
  const hero = field(entries.home, "hero")
  assert.ok(hero.localized && field(hero, "metaTitle") && field(hero, "metaDescription"))
  const signup = field(entries.home, "ctaBand")
  assert.ok(field(signup, "audience").localized && field(signup, "practice").localized)
  const venue = field(field(entries.site_settings, "contact"), "trainingVenue")
  assert.ok(field(venue, "name").localized)
  for (const key of ["street", "postalCode", "city"]) {
    assert.ok(field(venue, key).required && !field(venue, key).localized, key)
  }
  for (const entry of [entries.association_pages, entries.other_pages]) {
    assert.ok(field(entry, "description"), entry.path)
  }
})

test("News covers have descriptions and the editor exposes both fields", () => {
  const { fields } = cms.content.find(entry => entry.name === "news_posts")
  assert.ok(fields.some(field => field.name === "heroImage" && field.type === "image"))
  assert.ok(fields.some(field => field.name === "heroImageAlt" && field.type === "string"))
  for (const file of readdirSync(new URL("../content/news/", import.meta.url))) {
    if (!file.endsWith(".md")) continue
    const news = frontmatter(`news/${file.slice(0, -3)}`)
    if (!news.heroImage) continue
    assert.ok(news.heroImageAlt?.trim(), file)
    if (news.heroImage.startsWith("/")) {
      assert.ok(existsSync(new URL(`../public${news.heroImage}`, import.meta.url)), file)
    }
  }
})

test("Locally hosted video posters exist in the static export source", () => {
  const { videosIndex } = frontmatter("site")
  for (const { thumbnail } of videosIndex.videos) {
    if (thumbnail?.startsWith("/")) {
      assert.ok(existsSync(new URL(`../public${thumbnail}`, import.meta.url)), thumbnail)
    }
  }
})

test("Both headers keep news accessible and leave association pages to the footer", () => {
  const { nav, footerColumns } = frontmatter("site")
  const slugs = ["o-nas", "statut", "deklaracje", "walne-zgromadzenie", "standardy-ochrony-maloletnich"]
  for (const lang of locales) {
    const header = nav[lang].flatMap(item => [item, ...(item.children ?? [])])
    const footer = footerColumns[lang].flatMap(column => column.links ?? [])
    assert.ok(header.some(link => link.href === "/news/"), lang)
    assert.ok(footer.some(link => link.href === "/news/"), lang)
    assert.ok(!header.some(link => link.href?.startsWith("/stowarzyszenie/")), lang)
    for (const slug of slugs) {
      const path = `/stowarzyszenie/${slug}/`
      assert.equal(footer.filter(link => link.href === path).length, 1, `${lang} ${path}`)
    }
  }
})

test("Home page lists are shared and section links stay in the current language", () => {
  const home = frontmatter("home")
  const site = frontmatter("site")
  assert.ok(Array.isArray(home.teams))
  assert.ok(Array.isArray(home.sponsors))
  for (const lang of locales) {
    const hero = home.hero[lang]
    const links = [hero.primaryCta, hero.secondaryCta, site.cta?.[lang], ...site.nav[lang]]
    for (const link of links) {
      const href = link?.href
      if (href?.match(/^\/(en\/)?#/)) {
        assert.ok(href.startsWith(lang === "pl" ? "/#" : "/en/#"), href)
      }
    }
  }
})
