import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/components/HomeView.vue'),
    },
    {
      path: '/tour/:id',
      name: 'tour-detail',
      component: () => import('@/components/TourDetail.vue'),
      props: true
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('@/components/CartPage.vue'),
    }
  ],
})

export default router