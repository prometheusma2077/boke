import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AboutPage from '../AboutPage.vue'

describe('AboutPage', () => {
  it('renders page title', () => {
    const wrapper = mount(AboutPage, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>', props: ['to'] },
        },
      },
    })
    expect(wrapper.text()).toContain('关于我')
  })

  it('renders contact section', () => {
    const wrapper = mount(AboutPage, {
      global: {
        stubs: {
          'router-link': { template: '<a><slot /></a>', props: ['to'] },
        },
      },
    })
    expect(wrapper.text()).toContain('联系方式')
  })
})
