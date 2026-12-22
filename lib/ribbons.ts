export const ribbonHeight = 520

export type RibbonSide = "left" | "right"
export type Point = [x: number, y: number]
type Curve = [x1: number, y1: number, x2: number, y2: number, x: number, y: number]
export type Outline = [start: Point, ...segments: (Point | Curve)[]]

// The static SVG and its animation share the same move, line and cubic commands.
export function ribbonPath(
  [start, ...segments]: Outline,
  point: (x: number, y: number, anchorY?: number) => string = (x, y) => `${x} ${y}`,
) {
  let d = `M${point(...start)}`
  let previousY = start[1]
  for (const segment of segments) {
    if (segment.length === 2) {
      d += `L${point(...segment)}`
      previousY = segment[1]
    } else {
      const [x1, y1, x2, y2, x, y] = segment
      d += `C${point(x1, y1, previousY)} ${point(x2, y2, y)} ${point(x, y)}`
      previousY = y
    }
  }
  return d + "Z"
}

export const ribbons: Record<RibbonSide, { fill: string; outline: Outline }[]> = {
  left: [
    {
      fill: "var(--coral)",
      outline: [
        [-5, 162],
        [56, 171, 144, 232, 147, 357],
        [150, 443, 188, 496, 349, 530],
        [160, 530],
        [96, 466, 123, 403, 119, 343],
        [113, 249, 76, 208, -5, 162],
      ],
    },
    {
      fill: "var(--rose-stripe)",
      outline: [
        [-11, 60],
        [143, 139, 135, 289, 109, 355],
        [88, 409, 104, 482, 206, 535],
        [-15, 535],
        [-54, 420, 59, 377, 67, 283],
        [74, 196, 48, 131, -11, 60],
      ],
    },
    {
      fill: "var(--primary)",
      outline: [
        [-16, 384],
        [93, 338, 243, 223, 236, 185],
        [229, 147, 151, 153, 126, 222],
        [135, 164, 203, 124, 241, 154],
        [300, 201, 213, 350, -16, 474],
      ],
    },
  ],
  right: [
    {
      fill: "var(--coral)",
      outline: [
        [170, -5],
        [286, 70, 282, 174, 258, 238],
        [243, 280, 250, 332, 310, 384],
        [220, 339, 200, 298, 215, 214],
        [233, 113, 199, 67, 78, -5],
      ],
    },
    {
      fill: "var(--rose-stripe)",
      outline: [
        [151, -12],
        [304, 30, 380, 147, 322, 259],
        [276, 348, 317, 445, 460, 483],
        [460, 318],
        [314, 297, 489, 191, 384, 66],
        [354, 30, 314, 1, 270, -12],
      ],
    },
    {
      fill: "var(--primary)",
      outline: [
        [443, 17],
        [218, 107, 97, 312, 170, 345],
        [230, 372, 284, 300, 283, 265],
        [292, 300, 232, 391, 157, 355],
        [68, 311, 175, 66, 443, -22],
      ],
    },
  ],
}
