// These files are served directly by GitHub Pages. Keep original URLs for
// development, remote images and formats that aren't local raster uploads.
/** @typedef {"news" | "club" | "sponsor"} ImageKind */

/** @param {string | undefined} src @param {ImageKind} kind */
export function imageVariants(src, kind) {
  if (!src || !/^\/uploads\/.+\.(jpe?g|png|webp)$/i.test(src)) return []
  const name = decodeURIComponent(src.slice("/uploads/".length))
  if (name.split("/").some(part => !part || part === "." || part === "..") || name.includes("\\")) {
    throw new Error(`Invalid upload path: ${src}`)
  }
  const widths = kind === "sponsor" ? [null] : [480, 800, 1200]
  return widths.map(width => ({
    width,
    file: `images/${kind}/${width ? width + "/" : ""}${name}.webp`,
  }))
}

/** @param {string | undefined} src @param {ImageKind} kind */
export function imageSrcSet(src, kind) {
  if (process.env.NODE_ENV !== "production") return undefined
  return imageVariants(src, kind).map(({ file, width }) => {
    const url = "/" + file.split("/").map(encodeURIComponent).join("/")
    return width ? `${url} ${width}w` : url
  }).join(", ") || undefined
}
