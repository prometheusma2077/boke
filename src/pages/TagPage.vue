<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">
      标签: <span class="text-blue-600 dark:text-blue-400">#{{ tag }}</span>
    </h1>
    <PostList :posts="filteredPosts" />
    <div v-if="filteredPosts.length === 0" class="text-center py-20 text-gray-500">
      暂无该标签的文章
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePosts } from '../composables/usePosts'
import PostList from '../components/PostList.vue'

const route = useRoute()
const { posts } = usePosts()

const tag = computed(() => route.params.tag)

const filteredPosts = computed(() =>
  posts.value.filter(p => p.tags.includes(tag.value))
)
</script>
