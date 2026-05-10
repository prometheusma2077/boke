import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import PostPage from '../PostPage.vue'

vi.mock('vue-router', () => ({
  useRoute: vi.fn(),
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('../../composables/usePosts', () => ({
  usePosts: vi.fn(),
}))

describe('PostPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders post when found', async () => {
    const { useRoute } = await import('vue-router')
    const { usePosts } = await import('../../composables/usePosts')

    useRoute.mockReturnValue({ params: { slug: 'hello-world' }, query: {}, path: '/post/hello-world' })
    usePosts.mockReturnValue({
      posts: ref([{
        slug: 'hello-world',
        title: 'Test Post',
        date: '2026-05-10',
        tags: ['Vue'],
        excerpt: 'Excerpt',
        html: '<p>Content</p>',
      }]),
    })

    const wrapper = mount(PostPage, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>', props: ['to'] },
          TagBadge: { template: '<span class="tag" />', props: ['tag'] },
          CommentSection: { template: '<div class="comments" />' },
        },
      },
    })

    expect(wrapper.find('article').exists()).toBe(true)
    expect(wrapper.text()).toContain('Test Post')
  })

  it('shows not found message when post does not exist', async () => {
    const { useRoute } = await import('vue-router')
    const { usePosts } = await import('../../composables/usePosts')

    useRoute.mockReturnValue({ params: { slug: 'nonexistent' }, query: {}, path: '/post/nonexistent' })
    usePosts.mockReturnValue({
      posts: ref([{
        slug: 'other',
        title: 'Other',
        date: '2026-01-01',
        tags: [],
        excerpt: '',
        html: '<p>x</p>',
      }]),
    })

    const wrapper = mount(PostPage, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>', props: ['to'] },
          TagBadge: { template: '<span />', props: ['tag'] },
          CommentSection: { template: '<div />' },
        },
      },
    })

    expect(wrapper.text()).toContain('文章未找到')
  })
})
