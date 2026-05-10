import { ref, computed } from 'vue'

export function useSearch(posts) {
  const query = ref('')

  const results = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return posts.value
    return posts.value.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.excerpt.toLowerCase().includes(q)
    )
  })

  return { query, results }
}
