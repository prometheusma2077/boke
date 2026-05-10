<template>
  <div>
    <SearchBar v-model="searchQuery" class="mb-8" />
    <PostList :posts="filteredPosts" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { usePosts } from '../composables/usePosts'
import PostList from '../components/PostList.vue'
import SearchBar from '../components/SearchBar.vue'

const route = useRoute()
const { posts } = usePosts()

const searchQuery = ref(route.query.q || '')

const filteredPosts = computed(() => {
  let result = posts.value

  if (route.query.tag) {
    result = result.filter(p => p.tags.includes(route.query.tag))
  }

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.excerpt.toLowerCase().includes(q)
    )
  }

  return result
})
</script>
