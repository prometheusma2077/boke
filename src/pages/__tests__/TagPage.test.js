import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import TagPage from '../TagPage.vue'

vi.mock('vue-router', () => ({
  useRoute: vi.fn(),
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('../../composables/usePosts', () => ({
  usePosts: vi.fn(),
}))

describe('TagPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows empty state when no posts match tag', async () => {
    const { useRoute } = await import('vue-router')
    const { usePosts } = await import('../../composables/usePosts')

    useRoute.mockReturnValue({ params: { tag: 'empty-tag' }, query: {}, path: '/tag/empty-tag' })
    usePosts.mockReturnValue({
      posts: ref([
        { slug: 'p1', title: 'P1', date: '2026-01-01', tags: ['Vue'], excerpt: '', html: '' },
      ]),
    })

    const wrapper = mount(TagPage, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>', props: ['to'] },
          PostList: { template: '<div />', props: ['posts'] },
        },
      },
    })

    expect(wrapper.text()).toContain('暂无该标签的文章')
  })

  it('shows matching posts for a given tag', async () => {
    const { useRoute } = await import('vue-router')
    const { usePosts } = await import('../../composables/usePosts')

    useRoute.mockReturnValue({ params: { tag: 'Vue' }, query: {}, path: '/tag/Vue' })
    usePosts.mockReturnValue({
      posts: ref([
        { slug: 'vue-1', title: 'Vue Guide', date: '2026-05-10', tags: ['Vue'], excerpt: '', html: '' },
        { slug: 'css-1', title: 'CSS Guide', date: '2026-05-09', tags: ['CSS'], excerpt: '', html: '' },
      ]),
    })

    const wrapper = mount(TagPage, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>', props: ['to'] },
          PostList: { template: '<div class="post-list" />', props: ['posts'] },
        },
      },
    })

    expect(wrapper.text()).toContain('#Vue')
  })
})
