export interface User {
    id: string
    name: string
    email: string
    role: 'admin' | 'editor' | 'viewer'
    status: 'active' | 'inactive'
    lastLogin: string
}
