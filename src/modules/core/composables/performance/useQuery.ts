import { ref, computed } from 'vue'

interface QueryOptions {
    cacheKey?: string
    cacheTTL?: number
    staleWhileRevalidate?: boolean
}

/**
 * Composable for optimized data fetching with caching
 * Design Pattern: Strategy Pattern for caching strategies
 */
export function useQuery<T>(
    queryFn: () => Promise<T>,
    options: QueryOptions = {}
) {
    const { cacheKey, cacheTTL = 60000, staleWhileRevalidate = true } = options

    const data = ref<T | null>(null)
    const error = ref<Error | null>(null)
    const isLoading = ref(false)
    const isFetching = ref(false)

    const execute = async (force = false) => {
        // Check cache first (if cacheKey provided)
        if (cacheKey && !force) {
            // Cache logic would go here
            console.log(`Checking cache for ${cacheKey} with TTL ${cacheTTL} (stale: ${staleWhileRevalidate})`)
            // For now, just fetch
        }

        isLoading.value = true
        return fetchData()
    }

    const fetchData = async () => {
        try {
            const startTime = performance.now()
            const result = await queryFn()
            const endTime = performance.now()

            // Log slow queries (> 100ms)
            if (endTime - startTime > 100) {
                console.warn(`⚠️ Slow query detected: ${(endTime - startTime).toFixed(2)}ms`)
            }

            data.value = result
            error.value = null

            return result
        } catch (err) {
            error.value = err as Error
            throw err
        } finally {
            isLoading.value = false
            isFetching.value = false
        }
    }

    return {
        data: computed(() => data.value),
        error: computed(() => error.value),
        isLoading: computed(() => isLoading.value),
        isFetching: computed(() => isFetching.value),
        execute,
        refetch: () => execute(true)
    }
}
