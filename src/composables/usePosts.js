import { ref } from 'vue'
import MarkdownIt from 'markdown-it'
import fm from 'front-matter'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
})

function normalizeDate(date) {
  if (!date) return ''
  if (date instanceof Date) return date.toISOString().slice(0, 10)
  return String(date)
}

export function parsePost(raw, path) {
  const { attributes, body } = fm(raw)
  const slug = path.replace('/posts/', '').replace('.md', '')
  return {
    slug,
    title: attributes.title || slug,
    date: normalizeDate(attributes.date),
    tags: attributes.tags || [],
    excerpt: attributes.excerpt || '',
    html: md.render(body),
  }
}

const posts = ref([])

const modules = import.meta.glob('/posts/*.md', { query: '?raw', import: 'default' })

async function loadPosts() {
  const results = await Promise.all(
    Object.entries(modules).map(async ([path, loader]) => {
      const raw = await loader()
      return parsePost(raw, path)
    })
  )
  results.sort((a, b) => b.date.localeCompare(a.date))
  posts.value = results
}

loadPosts()

export function usePosts() {
  return { posts }
}
