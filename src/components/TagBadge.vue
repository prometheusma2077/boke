<template>
  <router-link
    :to="`/tag/${tag}`"
    class="inline-block px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-700 dark:hover:text-blue-300 transition-colors no-underline"
  >
    #{{ tag }}
  </router-link>
</template>

<script setup>
defineProps({
  tag: { type: String, required: true },
})
</script>
