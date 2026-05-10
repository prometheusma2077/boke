import { ref, watchEffect } from 'vue'

const STORAGE_KEY = 'blog-theme'

const isDark = ref(false)

function apply() {
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
}

function init() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'dark') {
    isDark.value = true
  } else if (stored === 'light') {
    isDark.value = false
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  apply()
}

function toggle() {
  isDark.value = !isDark.value
  apply()
}

init()

export function useTheme() {
  return { isDark, toggle }
}
