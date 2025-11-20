import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('./components/DashboardView.vue'),
        meta: {
            title: 'Dashboard',
            requiresAuth: false
        }
    },
    {
        path: '/performance',
        name: 'performance',
        component: () => import('./components/DashboardView.vue'),
        meta: {
            title: 'Performance Dashboard',
            requiresAuth: false
        }
    },
    {
        path: '/dashboard-new',
        name: 'dashboard-new',
        component: () => import('./components/DashboardView.vue'),
        meta: {
            title: 'New Performance Dashboard',
            requiresAuth: false
        }
    }
]

export default routes
