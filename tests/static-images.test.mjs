import assert from "node:assert/strict"
import test from "node:test"
import { imageVariants } from "../lib/static-images.mjs"

test("Only local raster uploads get static image variants", () => {
  for (const src of [undefined, "/brand/banner.png", "/uploads/club.svg", "https://example.org/club.jpg"]) {
    assert.deepEqual(imageVariants(src, "news"), [])
  }
  for (const src of ["/uploads/../outside.png", "/uploads/a/%2e%2e/b.jpg", "/uploads/a%5Cfile.png"]) {
    assert.throws(() => imageVariants(src, "news"), /Invalid upload path/)
  }
})

test("News and club crops keep distinct paths for the same photo and nested uploads", () => {
  const photo = "/uploads/zesp%C3%B3%C5%82/cheer%201.JPG"
  const covers = imageVariants(photo, "news")
  const club = imageVariants(photo, "club")
  assert.deepEqual(covers, imageVariants(decodeURIComponent(photo), "news"))
  assert.deepEqual(covers.map(image => image.width), [480, 800, 1200])
  const files = [...club, ...covers].map(image => image.file)
  assert.equal(new Set(files).size, files.length)
  assert.equal(imageVariants("/uploads/logo.png", "sponsor").length, 1)
})
