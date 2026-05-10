<template>
  <div v-if="posts.length > 0" class="space-y-6">
    <PostCard v-for="post in posts" :key="post.slug" :post="post" />
  </div>
  <div v-else class="text-center py-20 text-gray-500">
    暂无文章
  </div>
</template>

<script setup>
import PostCard from './PostCard.vue'

defineProps({
  posts: { type: Array, required: true },
})
</script>
