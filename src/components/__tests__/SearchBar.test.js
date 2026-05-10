import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchBar from '../SearchBar.vue'

describe('SearchBar', () => {
  it('renders input with placeholder', () => {
    const wrapper = mount(SearchBar, {
      props: { modelValue: '' },
    })
    const input = wrapper.find('input')
    expect(input.attributes('placeholder')).toBe('搜索文章...')
  })

  it('displays modelValue in input', () => {
    const wrapper = mount(SearchBar, {
      props: { modelValue: 'Vue' },
    })
    const input = wrapper.find('input')
    expect(input.element.value).toBe('Vue')
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(SearchBar, {
      props: { modelValue: '' },
    })
    const input = wrapper.find('input')
    await input.setValue('test')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['test'])
  })

  it('handles empty modelValue', () => {
    const wrapper = mount(SearchBar, {
      props: { modelValue: '' },
    })
    expect(wrapper.find('input').element.value).toBe('')
  })
})
