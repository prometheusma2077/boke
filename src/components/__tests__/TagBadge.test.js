import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TagBadge from '../TagBadge.vue'

function mountBadge(tag = 'Vue') {
  return mount(TagBadge, {
    props: { tag },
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

describe('TagBadge', () => {
  it('renders tag text with # prefix', () => {
    const wrapper = mountBadge('Vue')
    expect(wrapper.text()).toBe('#Vue')
  })

  it('links to tag filter page', () => {
    const wrapper = mountBadge('JavaScript')
    const link = wrapper.find('a[href="/tag/JavaScript"]')
    expect(link.exists()).toBe(true)
  })

  it('handles tags with special characters', () => {
    const wrapper = mountBadge('C++')
    const link = wrapper.find('a[href="/tag/C++"]')
    expect(link.exists()).toBe(true)
  })
})
