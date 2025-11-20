interface CacheEntry<T> {
    data: T
    timestamp: number
    ttl: number
}

class CacheService {
    private memoryCache = new Map<string, CacheEntry<any>>()
    private dbName = 'app-cache'
    private db: IDBDatabase | null = null

    async init() {
        return new Promise<void>((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1)

            request.onerror = () => reject(request.error)
            request.onsuccess = () => {
                this.db = request.result
                resolve()
            }

            request.onupgradeneeded = (event) => {
                const db = (event.target as IDBOpenDBRequest).result
                if (!db.objectStoreNames.contains('cache')) {
                    db.createObjectStore('cache')
                }
            }
        })
    }

    get<T>(key: string): T | null {
        const entry = this.memoryCache.get(key)
        if (entry && !this.isExpired(entry)) {
            return entry.data
        }
        return null
    }

    async getAsync<T>(key: string): Promise<T | null> {
        // Try memory cache first
        const memResult = this.get<T>(key)
        if (memResult) return memResult

        // Try IndexedDB
        if (!this.db) await this.init()

        return new Promise((resolve) => {
            const transaction = this.db!.transaction(['cache'], 'readonly')
            const store = transaction.objectStore('cache')
            const request = store.get(key)

            request.onsuccess = () => {
                const entry = request.result as CacheEntry<T> | undefined
                if (entry && !this.isExpired(entry)) {
                    this.memoryCache.set(key, entry)
                    resolve(entry.data)
                } else {
                    resolve(null)
                }
            }

            request.onerror = () => resolve(null)
        })
    }

    set<T>(key: string, data: T, ttl: number = 60000) {
        const entry: CacheEntry<T> = {
            data,
            timestamp: Date.now(),
            ttl
        }

        this.memoryCache.set(key, entry)

        if (this.db) {
            const transaction = this.db.transaction(['cache'], 'readwrite')
            const store = transaction.objectStore('cache')
            store.put(entry, key)
        }
    }

    isStale(key: string): boolean {
        const entry = this.memoryCache.get(key)
        if (!entry) return true

        const age = Date.now() - entry.timestamp
        return age > entry.ttl * 0.8
    }

    private isExpired(entry: CacheEntry<any>): boolean {
        return Date.now() - entry.timestamp > entry.ttl
    }

    clear() {
        this.memoryCache.clear()
        if (this.db) {
            const transaction = this.db.transaction(['cache'], 'readwrite')
            const store = transaction.objectStore('cache')
            store.clear()
        }
    }
}

export const cacheService = new CacheService()
