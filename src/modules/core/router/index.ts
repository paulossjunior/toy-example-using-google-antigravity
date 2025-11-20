import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Import module routes
import dashboardRoutes from '@/modules/dashboard/routes'
import usersRoutes from '@/modules/users/routes'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        redirect: '/dashboard'
    },
    ...dashboardRoutes,
    ...usersRoutes,
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../components/NotFound.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
