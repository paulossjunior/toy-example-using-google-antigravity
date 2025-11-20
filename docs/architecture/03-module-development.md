# Module Development Pattern

This guide shows the step-by-step process for creating a new feature module.

## Step 1: Define Types

Start by defining TypeScript interfaces for your data models.

```typescript
// modules/dashboard/types/dashboard.types.ts
export interface DashboardData {
  kpis: KPI[]
  charts: ChartData[]
  lastUpdated: string
}

export interface KPI {
  id: string
  title: string
  value: number
  trend: 'up' | 'down' | 'stable'
  change: number
}

export interface ChartData {
  id: string
  type: 'line' | 'bar' | 'pie'
  data: number[]
  labels: string[]
}
```

## Step 2: Create Service

Create a service to handle API calls.

```typescript
// modules/dashboard/services/dashboard.service.ts
import { apiClient } from '@/modules/core/services'
import type { DashboardData } from '../types'

class DashboardService {
  async getDashboard(): Promise<DashboardData> {
    const { data } = await apiClient.get<DashboardData>('/dashboard')
    return data
  }
  
  async getDashboardByDateRange(startDate: string, endDate: string): Promise<DashboardData> {
    const { data } = await apiClient.get<DashboardData>('/dashboard', {
      params: { start_date: startDate, end_date: endDate }
    })
    return data
  }
}

export const dashboardService = new DashboardService()
```

## Step 3: Create Store

Create a Pinia store for state management.

```typescript
// modules/dashboard/stores/dashboard.store.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { dashboardService } from '../services'
import type { DashboardData } from '../types'

export const useDashboardStore = defineStore('dashboard', () => {
  // State
  const data = ref<DashboardData | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  
  // Getters
  const kpis = computed(() => data.value?.kpis || [])
  const charts = computed(() => data.value?.charts || [])
  
  // Actions
  async function fetchDashboard() {
    loading.value = true
    error.value = null
    try {
      data.value = await dashboardService.getDashboard()
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }
  
  function reset() {
    data.value = null
    error.value = null
  }
  
  return {
    // State
    data,
    loading,
    error,
    // Getters
    kpis,
    charts,
    // Actions
    fetchDashboard,
    reset
  }
})
```

## Step 4: Create Composable

Create a composable to encapsulate business logic.

```typescript
// modules/dashboard/composables/useDashboardData.ts
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useDashboardStore } from '../stores'

export function useDashboardData() {
  const store = useDashboardStore()
  const { data, loading, error, kpis, charts } = storeToRefs(store)
  
  // Computed values
  const hasData = computed(() => data.value !== null)
  const isEmpty = computed(() => kpis.value.length === 0)
  
  // Methods
  const load = async () => {
    await store.fetchDashboard()
  }
  
  const refresh = async () => {
    store.reset()
    await load()
  }
  
  // Auto-load on mount
  onMounted(() => {
    if (!hasData.value) {
      load()
    }
  })
  
  return {
    // State
    data,
    loading,
    error,
    kpis,
    charts,
    // Computed
    hasData,
    isEmpty,
    // Methods
    load,
    refresh
  }
}
```

## Step 5: Create Component

Build the Vue component using your composable.

```vue
<!-- modules/dashboard/components/DashboardView.vue -->
<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <h1>Dashboard</h1>
      <button @click="refresh" :disabled="loading">
        Refresh
      </button>
    </header>
    
    <BaseSpinner v-if="loading" />
    
    <BaseAlert v-else-if="error" variant="error">
      {{ error }}
    </BaseAlert>
    
    <div v-else-if="hasData" class="dashboard-content">
      <div class="kpi-grid">
        <KpiCard
          v-for="kpi in kpis"
          :key="kpi.id"
          :kpi="kpi"
        />
      </div>
      
      <div class="charts-grid">
        <ChartWidget
          v-for="chart in charts"
          :key="chart.id"
          :chart="chart"
        />
      </div>
    </div>
    
    <div v-else class="empty-state">
      <p>No data available</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDashboardData } from '../composables'
import { BaseSpinner, BaseAlert } from '@/modules/shared/components'
import KpiCard from './KpiCard.vue'
import ChartWidget from './ChartWidget.vue'

const {
  loading,
  error,
  kpis,
  charts,
  hasData,
  refresh
} = useDashboardData()
</script>

<style scoped>
.dashboard {
  padding: 2rem;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
}
</style>
```

## Step 6: Define Routes

Define routes for your module.

```typescript
// modules/dashboard/routes.ts
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('./components/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      title: 'Dashboard',
      icon: 'dashboard'
    }
  }
]

export default routes
```

## Step 7: Export Module

Export the module's public API.

```typescript
// modules/dashboard/index.ts

// Components
export { default as DashboardView } from './components/DashboardView.vue'
export { default as KpiCard } from './components/KpiCard.vue'
export { default as ChartWidget } from './components/ChartWidget.vue'

// Composables
export * from './composables'

// Stores
export * from './stores'

// Types
export * from './types'

// Routes
export { default as routes } from './routes'
```

## Step 8: Register Routes

Add routes to the main router configuration.

```typescript
// modules/core/router/routes.ts
import dashboardRoutes from '@/modules/dashboard/routes'
import usersRoutes from '@/modules/users/routes'
import authRoutes from '@/modules/auth/routes'

export const routes = [
  ...dashboardRoutes,
  ...usersRoutes,
  ...authRoutes,
  // ... other routes
]
```

## Complete Module Example

A complete module structure:

```
dashboard/
├── components/
│   ├── DashboardView.vue       # Main page
│   ├── KpiCard.vue             # KPI display
│   ├── ChartWidget.vue         # Chart component
│   └── index.ts                # Export all components
│
├── composables/
│   ├── useDashboardData.ts     # Main data hook
│   ├── useCharts.ts            # Chart logic
│   └── index.ts                # Export all composables
│
├── services/
│   ├── dashboard.service.ts    # API calls
│   └── index.ts                # Export service
│
├── stores/
│   ├── dashboard.store.ts      # Pinia store
│   └── index.ts                # Export store
│
├── types/
│   ├── dashboard.types.ts      # TypeScript interfaces
│   └── index.ts                # Export types
│
├── __tests__/
│   ├── DashboardView.test.ts
│   ├── dashboard.service.test.ts
│   └── dashboard.store.test.ts
│
├── routes.ts                   # Route definitions
└── index.ts                    # Module public API
```

This module is:
- ✅ Self-contained
- ✅ Independently testable
- ✅ Lazy loadable
- ✅ Team-ownable
- ✅ Easy to maintain

## Quick Reference

| Step | File | Purpose |
|------|------|---------|
| 1 | `types/*.types.ts` | Define data models |
| 2 | `services/*.service.ts` | API integration |
| 3 | `stores/*.store.ts` | State management |
| 4 | `composables/use*.ts` | Business logic |
| 5 | `components/*.vue` | UI components |
| 6 | `routes.ts` | Route configuration |
| 7 | `index.ts` | Public exports |
| 8 | `core/router/routes.ts` | Register routes |
