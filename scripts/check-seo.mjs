import assert from "node:assert/strict"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import matter from "gray-matter"
import { parse } from "node-html-parser"

// Check the actual static HTML served by GitHub Pages, without client-side JS.
const read = file => readFileSync(join("out", file), "utf8")
const robots = read("robots.txt")
assert.match(robots, /^User-Agent: \*\s+Allow: \/$/im)
const sitemap = robots.match(/^Sitemap: (\S+)$/im)?.[1]
assert.ok(sitemap?.endsWith("/sitemap.xml"), "Missing sitemap in robots.txt")
const root = new URL(".", sitemap).href
const urls = parse(read("sitemap.xml")).querySelectorAll("loc").map(tag => tag.text)
const pages = new Set(urls)
assert.equal(pages.size, urls.length, "Duplicate sitemap URL")
assert.ok(pages.has(root) && pages.has(root + "en/"), "Missing homepage in sitemap")
const errorPage = parse(read("404.html"))
assert.ok(errorPage.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex"), "Indexable 404 page")

const translations = new Map()
const titles = new Set()
const descriptions = new Set()
let articles = 0

const home = parse(read("index.html"))
const englishHome = parse(read("en/index.html"))
assert.ok(englishHome.querySelector('footer a[href="/zapisy/"][hreflang="pl"]'), "Missing Polish sign-up link in English footer")
const { footerColumns } = matter(readFileSync("content/site.md", "utf8")).data
for (const [lang, html] of [["pl", home], ["en", englishHome]]) {
  const groups = footerColumns[lang].filter(column => column.collapsible && column.links?.length)
  const menus = html.querySelectorAll("footer details")
  assert.deepEqual(menus.map(menu => menu.querySelector("summary")?.text.trim()), groups.map(group => group.title), lang)
  for (const menu of menus) {
    assert.ok(!menu.hasAttribute("open"), lang)
    assert.ok(menu.querySelector("nav a[href]"), lang)
  }
}

const navigation = new Set(home.querySelectorAll("header a, footer a").map(link => link.getAttribute("href")))
for (const file of readdirSync("content/klub").filter(file => file.endsWith(".md"))) {
  const guide = file.slice(0, -3) + "/"
  assert.ok(pages.has(root + guide), `Missing club guide in sitemap: ${guide}`)
  assert.ok(navigation.has("/" + guide), `Missing club guide in navigation: ${guide}`)
  const main = parse(read(guide + "index.html")).querySelector("main")
  assert.ok(main?.querySelector(".prose")?.text.trim(), `Empty guide: ${guide}`)
  for (const link of main.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href")
    if (!href.startsWith("/")) continue
    const target = new URL(href, root)
    const filePath = decodeURIComponent(target.pathname) + (target.pathname.endsWith("/") ? "index.html" : "")
    assert.ok(existsSync(join("out", filePath)), `Broken link from ${guide} to ${href}`)
    if (target.hash) assert.ok(parse(read(filePath)).getElementById(target.hash.slice(1)), href)
  }
}

for (const url of urls) {
  assert.ok(url.startsWith(root) && url.endsWith("/"), url)
  const path = decodeURIComponent(url.slice(root.length))
  const html = parse(read(path + "index.html"))
  const head = html.querySelector("head")
  const meta = name => head.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute("content")
  const title = head.querySelector("title")?.text.trim()
  const description = meta("description")?.trim()
  const lang = html.querySelector("html").getAttribute("lang")
  const isArticle = /^news\/.+\/$/.test(path)

  assert.ok(lang === "pl" || lang === "en", `Missing or invalid language on ${url}`)
  assert.ok(title && description, `Missing title or description on ${url}`)
  titles.add(title)
  descriptions.add(description)
  assert.equal(html.querySelectorAll("h1").length, 1, url)
  assert.ok(!meta("robots")?.includes("noindex") && !head.querySelector('meta[http-equiv="refresh"]'), url)
  assert.equal(head.querySelectorAll('link[rel="canonical"]').length, 1, url)
  assert.equal(head.querySelector('link[rel="canonical"]').getAttribute("href"), url, url)
  assert.equal(meta("og:url"), url, url)
  assert.equal(meta("og:type"), isArticle ? "article" : "website", url)
  assert.equal(meta("og:title"), title, url)
  assert.equal(meta("og:description"), description, url)
  assert.equal(meta("og:locale"), lang === "pl" ? "pl_PL" : "en_GB", url)
  const image = meta("og:image")
  assert.ok(URL.canParse(image), `Missing absolute share image on ${url}`)
  assert.equal(meta("twitter:card"), "summary_large_image", url)
  assert.equal(meta("twitter:image"), image, url)
  if (image.startsWith(root)) assert.ok(existsSync(join("out", decodeURIComponent(image.slice(root.length)))), image)
  for (const photo of html.querySelectorAll("img[srcset]")) {
    for (const [, file] of photo.getAttribute("srcset").matchAll(/\/(images\/[^,\s]+)/g)) {
      assert.ok(existsSync(join("out", decodeURIComponent(file))), `Missing ${file} on ${url}`)
    }
  }

  const links = head.querySelectorAll("link[hreflang]")
  if (links.length) {
    const pair = Object.fromEntries(links.map(link => [link.getAttribute("hreflang"), link.getAttribute("href")]))
    assert.equal(links.length, 3, url)
    assert.notEqual(pair.pl, pair.en, url)
    assert.equal(pair[lang], url, url)
    assert.equal(pair["x-default"], pair.pl, url)
    translations.set(url, pair)
  }

  const nodes = html.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
    const data = JSON.parse(script.rawText)
    assert.equal(data["@context"], "https://schema.org", url)
    return data["@graph"]
  })
  const find = type => nodes.find(node => node["@type"] === type)
  if (path === "" || path === "en/") {
    assert.equal(find("WebSite")?.url, root, url)
    assert.equal(find("SportsOrganization")?.url, root, url)
    assert.ok(translations.has(url), url)
  } else {
    assert.ok(find("BreadcrumbList")?.itemListElement.length >= 2, url)
  }
  if (isArticle) {
    const article = find("NewsArticle")
    assert.equal(article?.mainEntityOfPage, url, url)
    assert.equal(article.headline, html.querySelector("h1").text, url)
    assert.equal(article.datePublished, html.querySelector("time")?.getAttribute("datetime"), url)
    assert.equal(article.datePublished, meta("article:published_time"), url)
    if (article.image) assert.equal(article.image, image, url)
    articles++
  }
}

for (const [url, pair] of translations) {
  for (const locale of ["pl", "en"]) {
    assert.deepEqual(translations.get(pair[locale]), pair, `Missing reciprocal ${locale} alternate on ${url}`)
  }
}

// Redirects and the latest-edition alias are the only competition URLs omitted.
for (const file of readdirSync("out", { recursive: true })) {
  if (file !== "index.html" && !file.endsWith("/index.html")) continue
  const url = new URL(file.replace(/index\.html$/, ""), root).href
  if (pages.has(url)) continue
  const head = parse(read(file)).querySelector("head")
  const redirect = head.querySelector('meta[http-equiv="refresh"]')?.getAttribute("content")
  const canonical = head.querySelector('link[rel="canonical"]')?.getAttribute("href")
  const noindex = head.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex")
  if (redirect) {
    assert.ok(noindex, file)
    assert.equal(redirect, `0;url=${new URL(canonical).href}`, file)
  } else {
    assert.ok(noindex || pages.has(canonical), `Missing page in sitemap: ${file}`)
  }
}

console.log(`${pages.size} canonical pages, ${translations.size} with reciprocal language links, ${articles} news articles`)
console.log(`${titles.size} distinct titles, ${descriptions.size} distinct descriptions`)
