import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PostList from '../PostList.vue'

const mockPosts = [
  { slug: 'post-1', title: 'Post 1', date: '2026-05-10', tags: [], excerpt: '' },
  { slug: 'post-2', title: 'Post 2', date: '2026-05-09', tags: [], excerpt: '' },
]

function mountList(posts) {
  return mount(PostList, {
    props: { posts },
    global: {
      stubs: {
        'router-link': { template: '<a><slot /></a>', props: ['to'] },
        'PostCard': { template: '<div class="post-card"><slot /></div>', props: ['post'] },
      },
    },
  })
}

describe('PostList', () => {
  it('renders correct number of PostCards', () => {
    const wrapper = mountList(mockPosts)
    expect(wrapper.findAll('.post-card')).toHaveLength(2)
  })

  it('shows empty message when no posts', () => {
    const wrapper = mountList([])
    expect(wrapper.text()).toContain('暂无文章')
  })

  it('renders single post', () => {
    const wrapper = mountList([mockPosts[0]])
    expect(wrapper.findAll('.post-card')).toHaveLength(1)
  })
})
