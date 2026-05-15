import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/store/dashboard',
      name: 'dashboard',
      components: {
        dashboard: () => import('../views/dashboardView.vue'),
      },
    },
    {
      path: '/store/appointments',
      name: 'appointments',
      components: {
        dashboard: () => import('../views/AppointmentsView.vue'),
      },
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
