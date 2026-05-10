<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <nav class="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <router-link to="/" class="text-lg font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          我的博客
        </router-link>
        <div class="flex items-center gap-4 text-sm">
          <router-link to="/" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">首页</router-link>
          <router-link to="/about" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">关于</router-link>
          <ThemeToggle />
        </div>
      </nav>
    </header>

    <main class="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
      <router-view />
    </main>

    <footer class="border-t border-gray-200 dark:border-gray-800 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
      <p>&copy; {{ new Date().getFullYear() }} 我的博客. Powered by Vue + Vite.</p>
    </footer>
  </div>
</template>

<script setup>
import ThemeToggle from '../components/ThemeToggle.vue'
</script>
