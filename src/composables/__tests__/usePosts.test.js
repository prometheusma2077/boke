import { describe, it, expect } from 'vitest'
import { parsePost } from '../usePosts'

const sampleMd = `---
title: 测试文章
date: 2026-05-10
tags: [Vue, 前端]
excerpt: 这是一篇测试文章
---

## 标题

正文内容。`

describe('parsePost', () => {
  it('extracts slug from file path', () => {
    const post = parsePost(sampleMd, '/posts/hello-world.md')
    expect(post.slug).toBe('hello-world')
  })

  it('parses frontmatter title', () => {
    const post = parsePost(sampleMd, '/posts/test.md')
    expect(post.title).toBe('测试文章')
  })

  it('parses frontmatter date', () => {
    const post = parsePost(sampleMd, '/posts/test.md')
    expect(post.date).toBe('2026-05-10')
  })

  it('parses frontmatter tags as array', () => {
    const post = parsePost(sampleMd, '/posts/test.md')
    expect(post.tags).toEqual(['Vue', '前端'])
  })

  it('parses frontmatter excerpt', () => {
    const post = parsePost(sampleMd, '/posts/test.md')
    expect(post.excerpt).toBe('这是一篇测试文章')
  })

  it('renders markdown body to HTML', () => {
    const post = parsePost(sampleMd, '/posts/test.md')
    expect(post.html).toContain('<h2>标题</h2>')
    expect(post.html).toContain('<p>正文内容。</p>')
  })

  it('uses slug as fallback title when no title in frontmatter', () => {
    const noTitle = `---
date: 2026-01-01
---

Content`
    const post = parsePost(noTitle, '/posts/my-post.md')
    expect(post.title).toBe('my-post')
  })

  it('returns empty defaults for missing frontmatter fields', () => {
    const minimal = `---
title: Only Title
---

Body`
    const post = parsePost(minimal, '/posts/minimal.md')
    expect(post.date).toBe('')
    expect(post.tags).toEqual([])
    expect(post.excerpt).toBe('')
  })
})
