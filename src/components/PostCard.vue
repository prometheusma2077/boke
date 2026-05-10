<template>
  <article class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
    <router-link :to="`/post/${post.slug}`" class="no-underline">
      <h2 class="text-xl font-semibold mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
        {{ post.title }}
      </h2>
    </router-link>
    <div class="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
      <time>{{ post.date }}</time>
    </div>
    <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
      {{ post.excerpt }}
    </p>
    <div class="flex gap-1.5">
      <TagBadge v-for="tag in post.tags" :key="tag" :tag="tag" />
    </div>
  </article>
</template>

<script setup>
import TagBadge from './TagBadge.vue'

defineProps({
  post: { type: Object, required: true },
})
</script>
