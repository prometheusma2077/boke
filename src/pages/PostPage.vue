<template>
  <article v-if="post">
    <header class="mb-8">
      <h1 class="text-3xl font-bold mb-4">{{ post.title }}</h1>
      <div class="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
        <time>{{ post.date }}</time>
        <div class="flex gap-1.5">
          <TagBadge v-for="tag in post.tags" :key="tag" :tag="tag" />
        </div>
      </div>
    </header>

    <div class="prose dark:prose-invert max-w-none" v-html="post.html" />

    <hr class="my-12 border-gray-200 dark:border-gray-800" />

    <CommentSection />
  </article>

  <div v-else class="text-center py-20 text-gray-500">
    <p class="text-lg">文章未找到</p>
    <router-link to="/" class="text-blue-600 hover:underline mt-2 inline-block">返回首页</router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePosts } from '../composables/usePosts'
import TagBadge from '../components/TagBadge.vue'
import CommentSection from '../components/CommentSection.vue'

const route = useRoute()
const { posts } = usePosts()

const post = computed(() =>
  posts.value.find(p => p.slug === route.params.slug)
)
</script>
