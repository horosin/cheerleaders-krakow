import { NewsRows, PageIntro } from "@/components/club-ui"
import { getAllNewsPosts, getNewsIndex } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const index = getNewsIndex()
const title = index.title || "Aktualności"
export const metadata = pageMetadata({ title, description: index.description, path: "/news/" })

export default function NewsIndexPage() {
  const posts = getAllNewsPosts()
  return (
    <main>
      <PageIntro title={title} description={index.description} eyebrow={index.eyebrow} />
      <div className="club-wrap club-section no-top-space">
        {posts.length ? <NewsRows posts={posts} /> : <p>Nowe wpisy pojawią się tutaj po publikacji.</p>}
      </div>
    </main>
  )
}
