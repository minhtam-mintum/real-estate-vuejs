import MainLayout from '@/layouts/MainLayout.vue'
import { EnumPath } from '@/utils/paths'
import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    path: EnumPath.home,
    component: MainLayout,
    children: [
      {
        path: '',
        component: () => import('@/pages/homePage/HomePage.vue'),
      },
    ],
  },
  // {
  //   path: '/login',
  //   component: LoginPage,
  // },
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
