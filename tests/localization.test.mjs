import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import test from "node:test"
import matter from "gray-matter"

const config = readFileSync(new URL("../.pages.yml", import.meta.url), "utf8")
const { data: cms } = matter(`---\n${config}\n---`)
const locales = cms.i18n.locales.map(({ code }) => code)
const entries = Object.fromEntries(cms.content.map(entry => [entry.name, entry]))
const field = (parent, name) => parent.fields.find(item => item.name === name)

function frontmatter(file) {
  return matter(readFileSync(new URL(`../content/${file}.md`, import.meta.url), "utf8")).data
}

test("Pages CMS keeps Polish publishing independent of the bilingual pages", () => {
  assert.equal(cms.i18n.default, "pl")
  assert.deepEqual(locales, ["pl", "en"])
  assert.equal(Object.keys(entries).length, cms.content.length, "CMS entry names must be unique")
  for (const name of ["site_settings", "home", "brand", "championship"]) {
    assert.equal(entries[name].i18n.scheme, "fields", name)
  }
  for (const name of ["news_posts", "association_pages", "other_pages"]) {
    assert.equal(entries[name].i18n, undefined, name)
  }
  const details = field(entries.championship, "details")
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
  const photo = field(entries.championship, "promoImage")
  assert.equal(photo.type, "image")
  assert.ok(!photo.localized)
  const details = field(entries.championship, "details")
  for (const key of ["promoText", "mediaUrl"]) {
    assert.ok(field(details, key), key)
  }
  const highlight = field(entries.home, "eventHighlight")
  assert.equal(highlight.localized, true)
  assert.ok(field(highlight, "mediaLabel"))
})

test("Editors can update search descriptions and the bilingual training answers", () => {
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

test("Club guides have independent Polish files and editable content in Pages CMS", () => {
  const guides = entries.club_guides
  assert.equal(guides.type, "group")
  const paths = new Set(guides.items.map(item => item.path))
  assert.equal(paths.size, guides.items.length)
  assert.deepEqual(paths, new Set(readdirSync("content/klub").filter(file => file.endsWith(".md"))
    .map(file => `content/klub/${file}`)))

  for (const guide of guides.items) {
    assert.equal(guide.type, "file")
    assert.equal(guide.i18n, undefined)
    const { data, content } = matter(readFileSync(guide.path, "utf8"))
    for (const [name, type] of Object.entries({ title: "string", description: "text", body: "rich-text" })) {
      const schema = cms.components[field(guide, name).component]
      assert.equal(schema.type, type)
      assert.ok(schema.required)
      assert.ok((name === "body" ? content : data[name]).trim(), guide.path)
    }
  }
  const contact = guides.items.find(guide => guide.name === "club_kontakt")
  const questions = field(contact, "questions")
  assert.ok(questions.list)
  assert.ok(field(questions, "label").required && field(questions, "text").required)
})

test("News covers have descriptions and the editor exposes both fields", () => {
  assert.equal(field(entries.news_posts, "heroImage")?.type, "image")
  assert.equal(field(entries.news_posts, "heroImageAlt")?.type, "string")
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

test("Editors can group footer links independently in each language", () => {
  const columns = field(entries.site_settings, "footerColumns")
  assert.ok(columns.localized && columns.list)
  assert.ok(field(columns, "title").required)
  assert.equal(field(columns, "collapsible").type, "boolean")
  assert.ok(!field(columns, "collapsible").required)
  for (const sections of Object.values(frontmatter("site").footerColumns)) {
    for (const section of sections) {
      if (section.collapsible != null) assert.equal(typeof section.collapsible, "boolean")
      if (section.collapsible) assert.ok(section.title.trim())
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
