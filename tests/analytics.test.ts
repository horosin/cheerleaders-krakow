import assert from "node:assert/strict"
import { test } from "node:test"
import { analyticsPageView } from "../lib/analytics"

test("page views require opt-in and omit queries and fragments", () => {
  const href = "https://club.example/dolacz/?email=test%40example.org#krok"
  const referrer = "https://elsewhere.example/start/?search=personal#top"
  for (const preference of [null, "no", "true"]) {
    assert.equal(analyticsPageView(preference, href, "Dołącz", referrer), undefined)
  }
  assert.deepEqual(analyticsPageView("yes", href, "Dołącz", referrer), {
    page_path: "/dolacz/",
    page_location: "https://club.example/dolacz/",
    page_title: "Dołącz",
    page_referrer: "https://elsewhere.example/start/",
  })
})
