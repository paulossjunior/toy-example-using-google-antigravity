# Data Flow Architecture

This document explains how data flows through the modular architecture.

## Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Component
    participant Composable
    participant Store
    participant Service
    participant Cache
    participant API
    
    User->>Component: Click "Load Dashboard"
    Component->>Composable: useDashboardData()
    Composable->>Store: fetchDashboard()
    Store->>Service: getDashboard()
    
    Service->>Cache: Check cache
    alt Cache Hit (1-10ms)
        Cache-->>Service: Return cached data
        Service-->>Store: Data
    else Cache Miss
        Service->>API: GET /api/dashboard
        API-->>Service: Response (50-100ms)
        Service->>Cache: Store in cache
        Service-->>Store: Data
    end
    
    Store-->>Composable: Update state
    Composable-->>Component: Reactive data
    Component-->>User: Display UI
    
    Note over Service,Cache: Multi-layer cache:<br/>Memory → IndexedDB
```

## Layer Responsibilities

### 1. Component Layer
**Responsibility:** Presentation and user interaction

- Renders UI based on reactive data
- Handles user events (clicks, input)
- Delegates logic to composables
- Minimal business logic

**Example:**
```vue
<template>
  <div>
    <button @click="load">Load Data</button>
    <div v-if="loading">Loading...</div>
    <div v-else>{{ data }}</div>
  </div>
</template>

<script setup>
import { useData } from '../composables'

const { data, loading, load } = useData()
</script>
```

### 2. Composable Layer
**Responsibility:** Business logic and state orchestration

- Coordinates between components and stores
- Implements business rules
- Provides computed values
- Manages lifecycle hooks

**Example:**
```typescript
export function useData() {
  const store = useDataStore()
  const { data, loading } = storeToRefs(store)
  
  const formattedData = computed(() => {
    // Business logic here
    return data.value?.map(item => ({
      ...item,
      displayName: `${item.firstName} ${item.lastName}`
    }))
  })
  
  const load = async () => {
    await store.fetchData()
  }
  
  return { data: formattedData, loading, load }
}
```

### 3. Store Layer
**Responsibility:** State management and persistence

- Maintains application state
- Provides reactive getters
- Implements actions for state mutations
- Coordinates with services

**Example:**
```typescript
export const useDataStore = defineStore('data', () => {
  const data = ref([])
  const loading = ref(false)
  
  async function fetchData() {
    loading.value = true
    try {
      data.value = await dataService.getData()
    } finally {
      loading.value = false
    }
  }
  
  return { data, loading, fetchData }
})
```

### 4. Service Layer
**Responsibility:** API communication and data transformation

- Makes HTTP requests
- Handles caching
- Transforms data formats
- Manages errors

**Example:**
```typescript
class DataService {
  async getData() {
    // Check cache first
    const cached = await cache.get('data')
    if (cached) return cached
    
    // Fetch from API
    const { data } = await apiClient.get('/data')
    
    // Transform snake_case to camelCase
    const transformed = transformKeys(data)
    
    // Cache the result
    await cache.set('data', transformed, { ttl: 300 })
    
    return transformed
  }
}
```

### 5. Cache Layer
**Responsibility:** Performance optimization

- Stores frequently accessed data
- Implements TTL (time to live)
- Provides multi-layer caching
- Handles cache invalidation

**Example:**
```typescript
class CacheService {
  private memoryCache = new Map()
  
  async get(key: string) {
    // Try memory cache first (fastest)
    if (this.memoryCache.has(key)) {
      const item = this.memoryCache.get(key)
      if (!this.isExpired(item)) {
        return item.data
      }
    }
    
    // Try IndexedDB (slower but persistent)
    const stored = await this.getFromIndexedDB(key)
    if (stored && !this.isExpired(stored)) {
      // Promote to memory cache
      this.memoryCache.set(key, stored)
      return stored.data
    }
    
    return null
  }
  
  async set(key: string, data: any, options: { ttl: number }) {
    const item = {
      data,
      expiresAt: Date.now() + (options.ttl * 1000)
    }
    
    // Store in both layers
    this.memoryCache.set(key, item)
    await this.setInIndexedDB(key, item)
  }
}
```

## Data Flow Patterns

### Pattern 1: Simple Read

```
User Action → Component → Composable → Store → Service → API
                ↓           ↓          ↓        ↓
              Display ← Computed ← State ← Transform ← Response
```

### Pattern 2: Cached Read

```
User Action → Component → Composable → Store → Service → Cache
                ↓           ↓          ↓        ↓         ↓
              Display ← Computed ← State ← Return ← Hit (fast!)
```

### Pattern 3: Write Operation

```
User Input → Component → Composable → Store → Service → API
                                       ↓                  ↓
                                  Update State ← Success Response
                                       ↓
                                Invalidate Cache
```

### Pattern 4: Real-time Update (Future)

```
WebSocket Event → Store → Reactive State → Component → UI Update
```

## Performance Optimizations

### 1. Request Deduplication

Multiple simultaneous requests for the same data are deduplicated:

```typescript
class Service {
  private pendingRequests = new Map()
  
  async getData(id: string) {
    // If request is already pending, return the same promise
    if (this.pendingRequests.has(id)) {
      return this.pendingRequests.get(id)
    }
    
    const promise = this.fetchData(id)
    this.pendingRequests.set(id, promise)
    
    try {
      const data = await promise
      return data
    } finally {
      this.pendingRequests.delete(id)
    }
  }
}
```

### 2. Lazy Loading

Components and modules are loaded on demand:

```typescript
const routes = [
  {
    path: '/dashboard',
    component: () => import('./modules/dashboard/components/DashboardView.vue')
  }
]
```

### 3. Computed Caching

Vue automatically caches computed values:

```typescript
const expensiveComputation = computed(() => {
  // This only runs when dependencies change
  return data.value.map(item => heavyTransform(item))
})
```

### 4. Debouncing

User input is debounced to reduce API calls:

```typescript
import { useDebounce } from '@/modules/core/composables'

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, 300)

watch(debouncedQuery, async (query) => {
  await search(query)
})
```

## Error Handling Flow

```
API Error → Service (catch) → Store (set error state) → Composable (expose error) → Component (display)
```

Example:

```typescript
// Service
async getData() {
  try {
    return await apiClient.get('/data')
  } catch (error) {
    throw new ApiError(error.message, error.response?.status)
  }
}

// Store
async fetchData() {
  this.error = null
  try {
    this.data = await service.getData()
  } catch (error) {
    this.error = error.message
    throw error
  }
}

// Composable
const { data, error } = storeToRefs(store)

// Component
<BaseAlert v-if="error" variant="error">
  {{ error }}
</BaseAlert>
```

## State Synchronization

### Local State vs Global State

**Use Local State (ref/reactive) when:**
- Data is only used in one component
- Data doesn't need to persist
- Data is UI-specific (e.g., modal open/closed)

**Use Global State (Pinia store) when:**
- Data is shared across components
- Data needs to persist across navigation
- Data comes from API

### State Persistence

```typescript
export const useAppStore = defineStore('app', () => {
  const preferences = ref(loadFromStorage('preferences') || {})
  
  watch(preferences, (newPrefs) => {
    saveToStorage('preferences', newPrefs)
  }, { deep: true })
  
  return { preferences }
})
```

## Summary

The data flow architecture ensures:

- ✅ **Clear separation of concerns** - Each layer has a specific responsibility
- ✅ **Predictable data flow** - Data flows in one direction
- ✅ **Performance optimization** - Caching and deduplication built-in
- ✅ **Error handling** - Errors are caught and propagated properly
- ✅ **Testability** - Each layer can be tested independently
