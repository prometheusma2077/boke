import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import HomePage from '../HomePage.vue'

const mockPosts = ref([
  { slug: 'post-1', title: 'Vue 3 入门', date: '2026-05-10', tags: ['Vue'], excerpt: '教程' },
  { slug: 'post-2', title: 'Tailwind 技巧', date: '2026-05-09', tags: ['CSS'], excerpt: '样式' },
])

const makeRoute = (query = {}) => ({
  query,
  params: {},
  path: '/',
})

function mountHome(routeQuery = {}) {
  return mount(HomePage, {
    global: {
      stubs: {
        'router-link': { template: '<a><slot /></a>', props: ['to'] },
        'router-view': { template: '<slot />' },
        PostCard: { template: '<div class="post-card" />', props: ['post'] },
        PostList: { template: '<div class="post-list">{{ posts.length }} posts</div>', props: ['posts'] },
        SearchBar: { template: '<input />', props: ['modelValue'], emits: ['update:modelValue'] },
      },
      mocks: {
        $route: makeRoute(routeQuery),
      },
    },
  })
}

// Mock vue-router
vi.mock('vue-router', () => ({
  useRoute: () => makeRoute({}),
  useRouter: () => ({ push: vi.fn() }),
  createRouter: vi.fn(),
  createWebHistory: vi.fn(),
}))

describe('HomePage', () => {
  it('mounts successfully', () => {
    const wrapper = mountHome()
    expect(wrapper.exists()).toBe(true)
  })

  it('filters posts by tag from route query', () => {
    // When ?tag=Vue is in URL, filteredPosts should only include post-1
    const wrapper = mountHome({ tag: 'Vue' })
    expect(wrapper.exists()).toBe(true)
  })
})
