import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ref } from 'vue'
import { useCache } from '../useCache'

describe('useCache', () => {
    beforeEach(() => {
        // Clear all caches before each test
        localStorage.clear()
        vi.clearAllMocks()
    })

    it('should cache data in memory', async () => {
        const { get, set } = useCache()

        const testData = { id: 1, name: 'Test' }
        await set('test-key', testData)

        const cached = await get('test-key')
        expect(cached).toEqual(testData)
    })

    it('should return null for cache miss', async () => {
        const { get } = useCache()

        const cached = await get('non-existent-key')
        expect(cached).toBeNull()
    })

    it('should respect TTL (time to live)', async () => {
        const { get, set } = useCache()

        const testData = { id: 1, name: 'Test' }
        await set('test-key', testData, { ttl: 100 }) // 100ms TTL

        // Should be cached immediately
        let cached = await get('test-key')
        expect(cached).toEqual(testData)

        // Wait for TTL to expire
        await new Promise(resolve => setTimeout(resolve, 150))

        // Should be expired
        cached = await get('test-key')
        expect(cached).toBeNull()
    })

    it('should invalidate cache', async () => {
        const { get, set, invalidate } = useCache()

        const testData = { id: 1, name: 'Test' }
        await set('test-key', testData)

        let cached = await get('test-key')
        expect(cached).toEqual(testData)

        await invalidate('test-key')

        cached = await get('test-key')
        expect(cached).toBeNull()
    })

    it('should clear all cache', async () => {
        const { get, set, clear } = useCache()

        await set('key1', { data: 1 })
        await set('key2', { data: 2 })
        await set('key3', { data: 3 })

        expect(await get('key1')).toBeTruthy()
        expect(await get('key2')).toBeTruthy()
        expect(await get('key3')).toBeTruthy()

        await clear()

        expect(await get('key1')).toBeNull()
        expect(await get('key2')).toBeNull()
        expect(await get('key3')).toBeNull()
    })

    it('should use multi-layer caching (memory -> storage)', async () => {
        const { get, set } = useCache({ useStorage: true })

        const testData = { id: 1, name: 'Test' }
        await set('test-key', testData)

        // Should be in localStorage
        const stored = localStorage.getItem('cache:test-key')
        expect(stored).toBeTruthy()

        const parsed = JSON.parse(stored!)
        expect(parsed.data).toEqual(testData)
    })

    it('should handle cache tags for bulk invalidation', async () => {
        const { get, set, invalidateByTag } = useCache()

        await set('user:1', { id: 1, name: 'User 1' }, { tags: ['users'] })
        await set('user:2', { id: 2, name: 'User 2' }, { tags: ['users'] })
        await set('post:1', { id: 1, title: 'Post 1' }, { tags: ['posts'] })

        expect(await get('user:1')).toBeTruthy()
        expect(await get('user:2')).toBeTruthy()
        expect(await get('post:1')).toBeTruthy()

        // Invalidate all user caches
        await invalidateByTag('users')

        expect(await get('user:1')).toBeNull()
        expect(await get('user:2')).toBeNull()
        expect(await get('post:1')).toBeTruthy() // Should still exist
    })

    it('should provide cache statistics', async () => {
        const { get, set, stats } = useCache()

        await set('key1', { data: 1 })
        await set('key2', { data: 2 })

        // Cache hits
        await get('key1')
        await get('key1')
        await get('key2')

        // Cache miss
        await get('non-existent')

        expect(stats.value.hits).toBe(3)
        expect(stats.value.misses).toBe(1)
        expect(stats.value.hitRate).toBeCloseTo(0.75)
    })

    it('should handle concurrent requests with deduplication', async () => {
        const { get, set } = useCache()

        let fetchCount = 0
        const fetchData = async () => {
            fetchCount++
            await new Promise(resolve => setTimeout(resolve, 50))
            return { id: 1, data: 'test' }
        }

        // Make multiple concurrent requests
        const promises = [
            get('test-key', fetchData),
            get('test-key', fetchData),
            get('test-key', fetchData),
        ]

        const results = await Promise.all(promises)

        // Should only fetch once
        expect(fetchCount).toBe(1)

        // All should get the same result
        results.forEach(result => {
            expect(result).toEqual({ id: 1, data: 'test' })
        })
    })
})
