import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/users',
        name: 'users',
        component: () => import('./components/UsersView.vue'),
        meta: {
            title: 'Users Management'
        }
    }
]

export default routes
