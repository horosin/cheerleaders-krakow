import { defaultSchema } from "hast-util-sanitize"
import type { Root } from "mdast"
import { toString } from "mdast-util-to-string"
import { remark } from "remark"
import remarkGfm from "remark-gfm"
import remarkHtml from "remark-html"

// Allow tap-to-call links in club articles while retaining all other defaults.
const sanitize = {
  ...defaultSchema,
  protocols: {
    ...defaultSchema.protocols,
    href: [...(defaultSchema.protocols?.href ?? []), "tel"],
  },
}

// Extract text, not Markdown links, formatting, headings or embedded HTML.
export function markdownSummary(markdown = "") {
  const paragraph = remark().parse(markdown).children.find(node => node.type === "paragraph")
  return paragraph ? toString(paragraph, { includeHtml: false }).replace(/\s+/g, " ").trim() : ""
}

// Archive pages can use a leading plain heading as the section and menu label.
export function splitSectionHeading(markdown = "") {
  const first = remark().parse(markdown).children[0]
  if (
    first?.type === "heading" && first.children.length === 1 &&
    first.children[0].type === "text" && first.position?.end.offset
  ) {
    return { title: first.children[0].value, body: markdown.slice(first.position.end.offset).trimStart() }
  }
  return { title: undefined, body: markdown }
}

export async function renderMarkdown(markdown: string, { article = false } = {}): Promise<string> {
  const processor = remark().use(remarkGfm)
  if (article) {
    // The page title is already an h1. Imported documents start at different levels.
    processor.use(() => (tree: Root) => {
      const headings = tree.children.filter((node) => node.type === "heading")
      if (!headings.length) return
      const topLevel = Math.min(...headings.map((heading) => heading.depth))
      for (const heading of headings) {
        heading.depth = Math.min(6, 2 + heading.depth - topLevel) as typeof heading.depth
      }
    })
  }
  const result = await processor.use(remarkHtml, { sanitize }).process(markdown)
  return result.toString()
}
