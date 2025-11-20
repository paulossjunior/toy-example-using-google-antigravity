import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('./components/DashboardView.vue'),
        meta: {
            title: 'Dashboard',
            requiresAuth: false // Set to true when auth is implemented
        }
    }
]

export default routes
