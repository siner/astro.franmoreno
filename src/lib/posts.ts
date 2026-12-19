import { getCollection, type CollectionEntry } from 'astro:content'

export type Post = CollectionEntry<'blog'>

/** Artículos publicados (sin drafts), del más reciente al más antiguo. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft)
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
}

/** Agrupa por año, años descendentes. */
export function groupByYear(posts: Post[]): { year: number; posts: Post[] }[] {
  const map = new Map<number, Post[]>()
  for (const post of posts) {
    const year = post.data.pubDate.getUTCFullYear()
    map.set(year, [...(map.get(year) ?? []), post])
  }
  return [...map.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, posts]) => ({ year, posts }))
}

/** Etiquetas más usadas. */
export function topTags(posts: Post[], limit = 10): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, limit)
}

/** URL de la página de etiqueta (sin normalizar el parámetro). */
export function tagUrl(tag: string): string {
  return `/tags/${tag}`
}
