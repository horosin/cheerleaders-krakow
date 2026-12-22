import { ribbonHeight, ribbonPath, ribbons, type Outline, type Point, type RibbonSide } from "@/lib/ribbons"

// Export one shared stylesheet for both languages.
export const dynamic = "force-static"

const frameCount = 16

function midpoint(a: Point, b: Point): Point {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
}

// Split long Béziers once so a bend can travel through the middle of a stroke.
function subdivide([start, ...segments]: Outline): Outline {
  const result: Outline = [start]
  let previous = start
  for (const segment of segments) {
    if (segment.length === 2) {
      result.push(segment)
      previous = segment
      continue
    }

    const [x1, y1, x2, y2, x, y] = segment
    const end: Point = [x, y]
    const a = midpoint(previous, [x1, y1])
    const b = midpoint([x1, y1], [x2, y2])
    const c = midpoint([x2, y2], end)
    const ab = midpoint(a, b)
    const bc = midpoint(b, c)
    result.push([...a, ...ab, ...midpoint(ab, bc)], [...bc, ...c, ...end])
    previous = end
  }
  return result
}

function wavePath(outline: Outline, phase: number) {
  return ribbonPath(outline, (x, y, anchorY = y) => {
    // One and a half waves, tapering to zero at the top and bottom of the viewBox.
    const position = (Math.PI * anchorY) / ribbonHeight
    const angle = 3 * position - phase
    const amplitude = Math.sin(position)

    // Move each control point along the tangent at its anchor to keep joins smooth.
    const delta = (Math.PI * (y - anchorY)) / ribbonHeight
    const radial = amplitude + delta * Math.cos(position)
    const tangent = 3 * delta * amplitude
    const dx = 13 * (radial * Math.sin(angle) + tangent * Math.cos(angle))
    const dy = 6 * (radial * Math.cos(angle) - tangent * Math.sin(angle))
    return `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`
  })
}

function ribbonFlow(side: RibbonSide, outline: Outline, index: number) {
  const name = `ribbon-${side}-${index}`
  const curve = subdivide(outline)
  const frames = Array.from({ length: frameCount }, (_, i) => {
    // Flow up from the left corner and down from the right, a quarter cycle apart.
    const phase = (2 * Math.PI * i) / frameCount
    const path = wavePath(curve, side === "left" ? -phase : phase + Math.PI / 2)
    const offset = i === 0 ? "0%,100%" : `${(100 * i) / frameCount}%`
    return `${offset}{d:path("${path}")}`
  })

  return `@keyframes ${name}{${frames.join("")}}
.hero-ribbon-${side} > path:nth-of-type(${index + 1}){animation:${name} 6s linear infinite}`
}

export function GET() {
  const styles = (["left", "right"] as const).flatMap((side) =>
    ribbons[side].map(({ outline }, i) => ribbonFlow(side, outline, i))
  )
  return new Response(styles.join("\n"), { headers: { "Content-Type": "text/css" } })
}
