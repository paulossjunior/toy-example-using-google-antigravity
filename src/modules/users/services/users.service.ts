import type { User } from '../types/user.types'

class UsersService {
    async getUsers(): Promise<User[]> {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))

        return [
            { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active', lastLogin: '2025-11-19T10:00:00Z' },
            { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'editor', status: 'active', lastLogin: '2025-11-18T15:30:00Z' },
            { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'viewer', status: 'inactive', lastLogin: '2025-10-01T09:00:00Z' },
            { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'editor', status: 'active', lastLogin: '2025-11-19T08:45:00Z' },
            { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', role: 'viewer', status: 'active', lastLogin: '2025-11-15T14:20:00Z' }
        ]
    }
}

export const usersService = new UsersService()
