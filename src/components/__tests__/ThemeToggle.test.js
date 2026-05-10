import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    vi.resetModules()
  })

  it('renders a button', async () => {
    const { default: ThemeToggle } = await import('../ThemeToggle.vue')
    const wrapper = mount(ThemeToggle)
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('toggles dark class on click', async () => {
    const { default: ThemeToggle } = await import('../ThemeToggle.vue')
    const wrapper = mount(ThemeToggle)
    const button = wrapper.find('button')
    const wasDark = document.documentElement.classList.contains('dark')
    await button.trigger('click')
    expect(document.documentElement.classList.contains('dark')).toBe(!wasDark)
  })

  it('two clicks return to original state', async () => {
    const { default: ThemeToggle } = await import('../ThemeToggle.vue')
    const wrapper = mount(ThemeToggle)
    const button = wrapper.find('button')
    const before = document.documentElement.classList.contains('dark')
    await button.trigger('click')
    await button.trigger('click')
    expect(document.documentElement.classList.contains('dark')).toBe(before)
  })
})
