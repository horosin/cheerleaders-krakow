import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import { mkdir, mkdtemp, readFile, rm, stat, utimes, writeFile } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import { promisify } from "node:util"
import sharp from "sharp"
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

test("The export reuses intact variants and refreshes changed or damaged images", async t => {
  const cwd = await mkdtemp(path.join(os.tmpdir(), "static-images-"))
  t.after(() => rm(cwd, { recursive: true, force: true }))
  await mkdir(path.join(cwd, "content/news"), { recursive: true })
  await mkdir(path.join(cwd, "public/uploads"), { recursive: true })
  await writeFile(path.join(cwd, "content/home.md"), "---\nclubSection:\n  en:\n    image: /uploads/photo.png\n---\n")
  const source = path.join(cwd, "public/uploads/photo.png")
  const upload = background => sharp({ create: { width: 40, height: 30, channels: 3, background } }).png().toFile(source)
  const build = () => promisify(execFile)(process.execPath, [path.resolve("scripts/static-images.mjs")], { cwd })
  const file = imageVariants("/uploads/photo.png", "club")[0].file
  const output = path.join(cwd, "out", file)
  const cache = path.join(cwd, ".next/cache/static-images", file)

  await upload("red")
  await build()
  const red = await readFile(output)
  await utimes(cache, 1, 1)
  await rm(path.join(cwd, "out"), { recursive: true })
  await build()
  assert.equal((await stat(cache)).mtimeMs, 1000)
  assert.deepEqual(await readFile(output), red)

  await writeFile(cache, "incomplete")
  await build()
  assert.deepEqual(await readFile(output), red)
  await upload("blue")
  await build()
  assert.notDeepEqual(await readFile(output), red)
})
