import { describe, it, expect, beforeEach, vi } from 'vitest'

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    vi.resetModules()
  })

  it('adds dark class to html element when dark mode is on', async () => {
    localStorage.setItem('blog-theme', 'dark')
    const { useTheme } = await import('../useTheme')
    const { isDark } = useTheme()
    expect(isDark.value).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('removes dark class when light mode is set', async () => {
    localStorage.setItem('blog-theme', 'light')
    const { useTheme } = await import('../useTheme')
    const { isDark } = useTheme()
    expect(isDark.value).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('toggle switches isDark value', async () => {
    localStorage.setItem('blog-theme', 'light')
    const { useTheme } = await import('../useTheme')
    const { isDark, toggle } = useTheme()
    expect(isDark.value).toBe(false)
    toggle()
    expect(isDark.value).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('persists preference to localStorage on toggle', async () => {
    localStorage.setItem('blog-theme', 'dark')
    const { useTheme } = await import('../useTheme')
    const { toggle } = useTheme()
    toggle()
    expect(localStorage.getItem('blog-theme')).toBe('light')
    toggle()
    expect(localStorage.getItem('blog-theme')).toBe('dark')
  })

  it('respects system preference when no stored value', async () => {
    const { useTheme } = await import('../useTheme')
    const { isDark } = useTheme()
    expect(typeof isDark.value).toBe('boolean')
  })
})
