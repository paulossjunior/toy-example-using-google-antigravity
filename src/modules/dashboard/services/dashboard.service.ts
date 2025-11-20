import { cacheService } from '@/modules/core/services/cache.service'
import type { DashboardData } from '../types/dashboard.types'

class DashboardService {
    private cacheKey = 'dashboard-data'
    private cacheTTL = 5 * 60 * 1000 // 5 minutes

    async getDashboard(): Promise<DashboardData> {
        // Check cache first
        const cached = await cacheService.getAsync<DashboardData>(this.cacheKey)
        if (cached) {
            console.log('✅ Cache hit: Dashboard data loaded in ~5-10ms')
            return cached
        }

        // Fetch from API (mock data for now)
        console.log('⏳ Cache miss: Fetching from API...')
        const data = await this.fetchMockData()

        // Cache the result
        cacheService.set(this.cacheKey, data, this.cacheTTL)

        return data
    }

    private async fetchMockData(): Promise<DashboardData> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 100))

        return {
            kpis: [
                {
                    id: '1',
                    title: 'Total Users',
                    value: 12543,
                    trend: 'up',
                    change: 12.5,
                    icon: '👥'
                },
                {
                    id: '2',
                    title: 'Revenue',
                    value: 45678,
                    trend: 'up',
                    change: 8.2,
                    icon: '💰'
                },
                {
                    id: '3',
                    title: 'Active Sessions',
                    value: 892,
                    trend: 'down',
                    change: -3.1,
                    icon: '📊'
                },
                {
                    id: '4',
                    title: 'Conversion Rate',
                    value: 3.24,
                    trend: 'stable',
                    change: 0.1,
                    icon: '📈'
                }
            ],
            charts: [],
            lastUpdated: new Date().toISOString()
        }
    }

    clearCache() {
        cacheService.clear()
    }
}

export const dashboardService = new DashboardService()
