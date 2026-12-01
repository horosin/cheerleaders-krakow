import assert from "node:assert/strict"
import { test } from "node:test"

// Run against a served static build with an installed Playwright module.
const local = process.env.TEST_SITE_URL ?? "http://127.0.0.1:4183"
const site = "https://cheerleaders-krakow.pl"
const disabledFlag = "ga-disable-G-65V919H57H"
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright")

function pageViews(page) {
  return page.evaluate(() => (window.dataLayer ?? [])
    .map((entry) => Array.from(entry))
    .filter(([command, event]) => command === "event" && event === "page_view")
    .map(([, , parameters]) => parameters))
}

test("revoking consent in one tab disables tracking and navigation in another", async () => {
  const browser = await chromium.launch()
  try {
    const context = await browser.newContext()
    let tagRequests = 0

    // Serve the production hostname from the local export. Never send requests to Google.
    await context.route("**/*", async (route) => {
      const url = new URL(route.request().url())
      if (url.origin === site) {
        const response = await fetch(local + url.pathname + url.search)
        return route.fulfill({
          status: response.status,
          contentType: response.headers.get("content-type") ?? "text/plain",
          body: Buffer.from(await response.arrayBuffer()),
        })
      }
      if (url.hostname === "www.googletagmanager.com") {
        tagRequests++
        return route.fulfill({ contentType: "text/javascript", body: "" })
      }
      return route.abort()
    })

    const first = await context.newPage()
    const second = await context.newPage()
    for (const page of [first, second]) {
      await page.goto(site + "/dolacz/?email=test%40example.org#krok")
      await page.waitForFunction((key) => window[key] === true, disabledFlag)
      await page.getByText("Ustawienia analityki", { exact: true }).click()
      assert.equal(await page.getByRole("checkbox").isChecked(), false)
      assert.deepEqual(await pageViews(page), [])
    }
    assert.equal(tagRequests, 0)

    await Promise.all([
      first.waitForRequest("**/gtag/js?*"),
      second.waitForRequest("**/gtag/js?*"),
      first.getByRole("checkbox").check(),
    ])
    assert.equal(await second.getByRole("checkbox").isChecked(), true)
    const views = await pageViews(second)
    assert.equal(views.length, 1)
    assert.equal(views[0].page_path, "/dolacz/")
    assert.equal(views[0].page_location, site + "/dolacz/")

    await first.getByRole("checkbox").uncheck()
    await second.waitForFunction((key) => window[key] === true, disabledFlag)
    assert.equal(await second.getByRole("checkbox").isChecked(), false)

    // Keep a reference to the original queue so a reload cannot hide an extra event.
    const queue = await second.evaluateHandle(() => window.dataLayer)
    await second.getByRole("link", { name: "Zadzwoń lub napisz" }).click()
    await second.waitForURL(site + "/kontakt/")
    await second.getByRole("heading", { name: "Kontakt", exact: true, level: 1 }).waitFor()
    assert.equal(await queue.evaluate((original) => original === window.dataLayer), true)
    await second.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    assert.deepEqual(await pageViews(second), views)
    assert.equal(tagRequests, 2)
  } finally {
    await browser.close()
  }
})
