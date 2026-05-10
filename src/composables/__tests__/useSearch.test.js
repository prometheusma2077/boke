import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useSearch } from '../useSearch'

function makePosts() {
  return ref([
    { title: 'Vue 3 入门', tags: ['Vue', '前端'], excerpt: 'Vue 3 基础教程' },
    { title: 'Tailwind CSS 技巧', tags: ['CSS', '前端'], excerpt: '实用 Tailwind 技巧' },
    { title: 'Node.js 进阶', tags: ['Node', '后端'], excerpt: '深入理解 Node.js' },
  ])
}

describe('useSearch', () => {
  it('returns all posts when query is empty', () => {
    const posts = makePosts()
    const { query, results } = useSearch(posts)
    query.value = ''
    expect(results.value).toHaveLength(3)
  })

  it('filters posts by title (case insensitive)', () => {
    const posts = makePosts()
    const { query, results } = useSearch(posts)
    query.value = 'vue'
    expect(results.value).toHaveLength(1)
    expect(results.value[0].title).toBe('Vue 3 入门')
  })

  it('filters posts by tag', () => {
    const posts = makePosts()
    const { query, results } = useSearch(posts)
    query.value = '前端'
    expect(results.value).toHaveLength(2)
  })

  it('filters posts by excerpt', () => {
    const posts = makePosts()
    const { query, results } = useSearch(posts)
    query.value = '基础教程'
    expect(results.value).toHaveLength(1)
  })

  it('returns empty array when no match', () => {
    const posts = makePosts()
    const { query, results } = useSearch(posts)
    query.value = '不存在的关键词'
    expect(results.value).toHaveLength(0)
  })

  it('trims whitespace from query', () => {
    const posts = makePosts()
    const { query, results } = useSearch(posts)
    query.value = '  vue  '
    expect(results.value).toHaveLength(1)
  })
})
