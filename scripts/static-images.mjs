import { createHash } from "node:crypto"
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import sharp from "sharp"
import { imageVariants } from "../lib/static-images.mjs"

// Keep one entry per output path. Hash the recipe, source and encoded bytes
// together so edited uploads, encoder upgrades and partial writes all miss.
const recipe = createHash("sha256")
  .update(await readFile(new URL(import.meta.url)))
  .update(JSON.stringify(sharp.versions))

async function cachedVariant(file, input, encode) {
  const cache = path.join(".next/cache/static-images", file)
  const checksum = bytes => input.copy().update(bytes).digest("hex")
  try {
    const bytes = await readFile(cache)
    if (checksum(bytes) === await readFile(cache + ".sha256", "utf8")) return bytes
  } catch (error) {
    if (error.code !== "ENOENT") throw error
  }

  const bytes = await encode()
  await mkdir(path.dirname(cache), { recursive: true })
  await writeFile(cache, bytes)
  await writeFile(cache + ".sha256", checksum(bytes))
  return bytes
}

async function exportImages(src, kind) {
  const variants = imageVariants(src, kind)
  if (!variants.length) return
  const source = await readFile(path.join("public", decodeURIComponent(src)))
  const input = recipe.copy().update(source)
  const image = sharp(source).autoOrient()

  if (kind !== "sponsor") {
    // Match object-cover and the 39% vertical focal point in the page layout.
    const { width, height } = (await image.metadata()).autoOrient
    const ratio = kind === "news" ? 3 / 2 : 4 / 3
    const cropWidth = Math.min(width, Math.round(height * ratio))
    const cropHeight = Math.round(cropWidth / ratio)
    image.extract({
      width: cropWidth,
      height: cropHeight,
      left: Math.round((width - cropWidth) / 2),
      top: Math.round((height - cropHeight) * 0.39),
    })
  }

  for (const { file, width } of variants) {
    const destination = path.join("out", file)
    await mkdir(path.dirname(destination), { recursive: true })
    const variant = width
      ? image.clone().resize({ width }).webp({ quality: 82 })
      : image.clone().resize({ height: 240, withoutEnlargement: true }).webp({ nearLossless: true, quality: 90 })
    const key = input.copy().update(JSON.stringify([kind, width]))
    const bytes = await cachedVariant(file, key, () => variant.toBuffer())
    await writeFile(destination, bytes)
  }
}

for (const file of await readdir("content/news")) {
  if (file === "index.md" || !file.endsWith(".md")) continue
  await exportImages(matter.read(path.join("content/news", file)).data.heroImage, "news")
}

const home = matter.read("content/home.md").data
await exportImages(home.clubSection.en.image, "club")
for (const { logo } of home.sponsors ?? []) await exportImages(logo, "sponsor")
