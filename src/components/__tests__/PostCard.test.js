import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PostCard from '../PostCard.vue'

const mockPost = {
  slug: 'hello-world',
  title: 'Hello World',
  date: '2026-05-10',
  tags: ['Vue', '前端'],
  excerpt: '这是我的第一篇博客',
}

function mountCard(post = mockPost) {
  return mount(PostCard, {
    props: { post },
    global: {
      stubs: {
        'router-link': {
          template: '<a :href="to"><slot /></a>',
          props: ['to'],
        },
      },
    },
  })
}

describe('PostCard', () => {
  it('renders post title', () => {
    const wrapper = mountCard()
    expect(wrapper.text()).toContain('Hello World')
  })

  it('renders post date', () => {
    const wrapper = mountCard()
    expect(wrapper.text()).toContain('2026-05-10')
  })

  it('renders post excerpt', () => {
    const wrapper = mountCard()
    expect(wrapper.text()).toContain('这是我的第一篇博客')
  })

  it('renders all tags', () => {
    const wrapper = mountCard()
    const tags = wrapper.findAllComponents({ name: 'TagBadge' })
    expect(tags).toHaveLength(2)
  })

  it('links to post detail page', () => {
    const wrapper = mountCard()
    const link = wrapper.find('a[href="/post/hello-world"]')
    expect(link.exists()).toBe(true)
  })
})
