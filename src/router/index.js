import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/HomePage.vue'),
  },
  {
    path: '/post/:slug',
    name: 'post',
    component: () => import('../pages/PostPage.vue'),
  },
  {
    path: '/tag/:tag',
    name: 'tag',
    component: () => import('../pages/TagPage.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../pages/AboutPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
