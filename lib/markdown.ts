import type { Root } from "mdast"
import { remark } from "remark"
import remarkGfm from "remark-gfm"
import remarkHtml from "remark-html"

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
  const result = await processor.use(remarkHtml).process(markdown)
  return result.toString()
}
