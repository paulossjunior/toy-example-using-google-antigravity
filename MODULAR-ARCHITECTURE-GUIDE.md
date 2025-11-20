# Modular Architecture Guide
## Understanding the Module-Based Structure

This guide explains how the modular architecture works and how to build features using this pattern.

---

## 🎯 Core Concept: Self-Contained Modules

Each feature is a **self-contained module** with everything it needs:

```
📦 Feature Module (e.g., dashboard/)
├── 🎨 components/      → UI components for this feature
├── 🔧 composables/     → Business logic & state hooks
├── 🌐 services/        → API calls & data fetching
├── 💾 stores/          → Pinia state management
├── 📝 types/           → TypeScript interfaces
├── 🛣️  routes.ts       → Route definitions
└── 📤 index.ts         → Public exports
```

---

## 🏗️ Three-Layer Architecture

```mermaid
graph TB
    subgraph "Layer 1: Core Module"
        Core[Core Infrastructure]
        CoreLayout[Layout Components]
        CoreAPI[API Client]
        CoreCache[Caching System]
        CoreA11y[Accessibility Utils]
    end
    
    subgraph "Layer 2: Shared Module"
        Shared[Shared Components]
        Button[BaseButton]
        Input[BaseInput]
        Table[BaseTable]
        Utils[Validators & Formatters]
    end
    
    subgraph "Layer 3: Feature Modules"
        Dashboard[Dashboard Module]
        Users[Users Module]
        Auth[Auth Module]
        Settings[Settings Module]
    end
    
    Dashboard --> Shared
    Users --> Shared
    Auth --> Shared
    Settings --> Shared
    
    Shared --> Core
    
    style Core fill:#2196F3,color:#fff
    style Shared fill:#FF9800,color:#fff
    style Dashboard fill:#4CAF50,color:#fff
    style Users fill:#4CAF50,color:#fff
    style Auth fill:#4CAF50,color:#fff
    style Settings fill:#4CAF50,color:#fff
```

### **Layer 1: Core Module** 🔵
**Purpose:** Infrastructure that all modules use

- **Layout System**: Header, Sidebar, Footer
- **API Client**: Axios instance with interceptors
- **Caching**: Multi-layer cache (Memory → IndexedDB)
- **Accessibility**: Focus management, screen reader support
- **Router**: Centralized routing configuration

### **Layer 2: Shared Module** 🟠
**Purpose:** Reusable UI components used across features

- **UI Components**: Button, Card, Modal, Badge
- **Form Components**: Input, Select, Checkbox, Radio
- **Data Components**: Table, Pagination, List
- **Utilities**: Validators, formatters, helpers

### **Layer 3: Feature Modules** 🟢
**Purpose:** Business logic and feature-specific code

- **Dashboard**: Analytics, KPIs, charts
- **Users**: User management, profiles
- **Auth**: Login, registration, password reset
- **Settings**: User preferences, configuration

---

## 📂 Complete Project Structure

```
edite-front/
├── src/
│   ├── modules/
│   │   │
│   │   ├── core/                          # 🔵 CORE MODULE
│   │   │   ├── components/
│   │   │   │   ├── AppLayout.vue          # Main layout wrapper
│   │   │   │   ├── AppHeader.vue          # Top navigation
│   │   │   │   ├── AppSidebar.vue         # Side navigation
│   │   │   │   ├── AppFooter.vue          # Footer
│   │   │   │   └── SkipLink.vue           # Accessibility skip link
│   │   │   │
│   │   │   ├── composables/
│   │   │   │   ├── accessibility/
│   │   │   │   │   ├── useFocus.ts        # Focus management
│   │   │   │   │   ├── useFocusTrap.ts    # Modal focus trap
│   │   │   │   │   ├── useAnnouncer.ts    # Screen reader announcements
│   │   │   │   │   └── useKeyboard.ts     # Keyboard navigation
│   │   │   │   │
│   │   │   │   ├── performance/
│   │   │   │   │   ├── useQuery.ts        # Optimized data fetching
│   │   │   │   │   ├── useCache.ts        # Multi-layer caching
│   │   │   │   │   ├── useDebounce.ts     # Debounce utility
│   │   │   │   │   └── useThrottle.ts     # Throttle utility
│   │   │   │   │
│   │   │   │   └── responsive/
│   │   │   │       ├── useResponsive.ts   # Breakpoint detection
│   │   │   │       ├── useTouch.ts        # Touch gestures
│   │   │   │       └── useOrientation.ts  # Device orientation
│   │   │   │
│   │   │   ├── services/
│   │   │   │   ├── api.service.ts         # Axios instance
│   │   │   │   ├── cache.service.ts       # Cache manager
│   │   │   │   └── storage.service.ts     # LocalStorage wrapper
│   │   │   │
│   │   │   ├── stores/
│   │   │   │   ├── app.store.ts           # Global app state
│   │   │   │   └── cache.store.ts         # Cache state
│   │   │   │
│   │   │   └── router/
│   │   │       ├── index.ts               # Router instance
│   │   │       ├── routes.ts              # Route aggregation
│   │   │       └── guards.ts              # Navigation guards
│   │   │
│   │   ├── shared/                        # 🟠 SHARED MODULE
│   │   │   ├── components/
│   │   │   │   ├── ui/
│   │   │   │   │   ├── BaseButton.vue     # Accessible button
│   │   │   │   │   ├── BaseCard.vue       # Card container
│   │   │   │   │   ├── BaseModal.vue      # Modal dialog
│   │   │   │   │   ├── BaseSpinner.vue    # Loading spinner
│   │   │   │   │   └── BaseAlert.vue      # Alert messages
│   │   │   │   │
│   │   │   │   ├── forms/
│   │   │   │   │   ├── BaseInput.vue      # Text input
│   │   │   │   │   ├── BaseSelect.vue     # Dropdown select
│   │   │   │   │   ├── BaseCheckbox.vue   # Checkbox
│   │   │   │   │   ├── FormField.vue      # Field wrapper with label
│   │   │   │   │   └── FormGroup.vue      # Group of fields
│   │   │   │   │
│   │   │   │   └── data/
│   │   │   │       ├── BaseTable.vue      # Data table
│   │   │   │       ├── BasePagination.vue # Pagination controls
│   │   │   │       └── BaseList.vue       # List component
│   │   │   │
│   │   │   ├── composables/
│   │   │   │   ├── useValidation.ts       # Form validation
│   │   │   │   ├── useForm.ts             # Form state management
│   │   │   │   └── usePagination.ts       # Pagination logic
│   │   │   │
│   │   │   └── utils/
│   │   │       ├── validators.ts          # Validation functions
│   │   │       ├── formatters.ts          # Data formatters
│   │   │       └── helpers.ts             # Helper functions
│   │   │
│   │   ├── dashboard/                     # 🟢 FEATURE MODULE
│   │   │   ├── components/
│   │   │   │   ├── DashboardView.vue      # Main dashboard page
│   │   │   │   ├── KpiCard.vue            # KPI display card
│   │   │   │   ├── ChartWidget.vue        # Chart component
│   │   │   │   └── StatsOverview.vue      # Statistics summary
│   │   │   │
│   │   │   ├── composables/
│   │   │   │   ├── useDashboardData.ts    # Dashboard data logic
│   │   │   │   └── useCharts.ts           # Chart data processing
│   │   │   │
│   │   │   ├── services/
│   │   │   │   └── dashboard.service.ts   # Dashboard API calls
│   │   │   │
│   │   │   ├── stores/
│   │   │   │   └── dashboard.store.ts     # Dashboard state
│   │   │   │
│   │   │   ├── types/
│   │   │   │   └── dashboard.types.ts     # Dashboard interfaces
│   │   │   │
│   │   │   ├── routes.ts                  # Dashboard routes
│   │   │   └── index.ts                   # Public exports
│   │   │
│   │   ├── users/                         # 🟢 FEATURE MODULE
│   │   │   ├── components/
│   │   │   │   ├── UsersList.vue
│   │   │   │   ├── UserCard.vue
│   │   │   │   ├── UserForm.vue
│   │   │   │   └── UserDetails.vue
│   │   │   │
│   │   │   ├── composables/
│   │   │   │   ├── useUsers.ts
│   │   │   │   └── useUserForm.ts
│   │   │   │
│   │   │   ├── services/
│   │   │   │   └── users.service.ts
│   │   │   │
│   │   │   ├── stores/
│   │   │   │   └── users.store.ts
│   │   │   │
│   │   │   ├── types/
│   │   │   │   └── user.types.ts
│   │   │   │
│   │   │   ├── routes.ts
│   │   │   └── index.ts
│   │   │
│   │   └── auth/                          # 🟢 FEATURE MODULE
│   │       ├── components/
│   │       │   ├── LoginForm.vue
│   │       │   ├── RegisterForm.vue
│   │       │   └── ForgotPassword.vue
│   │       │
│   │       ├── composables/
│   │       │   ├── useAuth.ts
│   │       │   └── useLogin.ts
│   │       │
│   │       ├── services/
│   │       │   └── auth.service.ts
│   │       │
│   │       ├── stores/
│   │       │   └── auth.store.ts
│   │       │
│   │       ├── types/
│   │       │   └── auth.types.ts
│   │       │
│   │       ├── routes.ts
│   │       └── index.ts
│   │
│   ├── assets/
│   │   └── styles/
│   │       ├── main.css
│   │       ├── variables.css
│   │       ├── accessibility.css
│   │       └── responsive.css
│   │
│   ├── App.vue
│   └── main.ts
│
├── public/
├── package.json
├── vite.config.ts
├── tsconfig.json
└── index.html
```

---

## 🔄 How Data Flows Through Modules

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

---

## 📝 Module Development Pattern

### Step 1: Define Types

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
```

### Step 2: Create Service

```typescript
// modules/dashboard/services/dashboard.service.ts
import { apiClient } from '@/modules/core/services'
import type { DashboardData } from '../types'

class DashboardService {
  async getDashboard(): Promise<DashboardData> {
    const { data } = await apiClient.get<DashboardData>('/dashboard')
    return data
  }
}

export const dashboardService = new DashboardService()
```

### Step 3: Create Store

```typescript
// modules/dashboard/stores/dashboard.store.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { dashboardService } from '../services'
import type { DashboardData } from '../types'

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardData | null>(null)
  const loading = ref(false)
  
  async function fetchDashboard() {
    loading.value = true
    try {
      data.value = await dashboardService.getDashboard()
    } finally {
      loading.value = false
    }
  }
  
  return { data, loading, fetchDashboard }
})
```

### Step 4: Create Composable

```typescript
// modules/dashboard/composables/useDashboardData.ts
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useDashboardStore } from '../stores'

export function useDashboardData() {
  const store = useDashboardStore()
  const { data, loading } = storeToRefs(store)
  
  const kpis = computed(() => data.value?.kpis || [])
  
  return {
    data,
    loading,
    kpis,
    load: store.fetchDashboard
  }
}
```

### Step 5: Create Component

```vue
<!-- modules/dashboard/components/DashboardView.vue -->
<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    
    <BaseSpinner v-if="loading" />
    
    <div v-else class="kpi-grid">
      <KpiCard
        v-for="kpi in kpis"
        :key="kpi.id"
        :kpi="kpi"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useDashboardData } from '../composables'
import { BaseSpinner } from '@/modules/shared/components'
import KpiCard from './KpiCard.vue'

const { loading, kpis, load } = useDashboardData()

onMounted(() => {
  load()
})
</script>
```

### Step 6: Define Routes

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
      title: 'Dashboard'
    }
  }
]

export default routes
```

### Step 7: Export Module

```typescript
// modules/dashboard/index.ts
export { default as DashboardView } from './components/DashboardView.vue'
export * from './composables'
export * from './stores'
export * from './types'
export { default as routes } from './routes'
```

---

## 🎯 Key Benefits

### ✅ **Separation of Concerns**
Each module handles its own:
- UI (components)
- Logic (composables)
- Data (stores)
- API (services)

### ✅ **Scalability**
- Add new features without touching existing code
- Teams can work on different modules independently
- Clear boundaries prevent conflicts

### ✅ **Reusability**
- Shared components used across all features
- Core utilities available to all modules
- Consistent patterns

### ✅ **Maintainability**
- Easy to find code (everything for a feature in one place)
- Clear dependencies
- Isolated testing

### ✅ **Performance**
- Lazy load modules on demand
- Code splitting per module
- Smaller initial bundle

---

## 🚀 Adding a New Module

1. **Create module directory**
   ```bash
   mkdir -p src/modules/new-feature/{components,composables,services,stores,types}
   ```

2. **Define types** in `types/`
3. **Create service** in `services/`
4. **Create store** in `stores/`
5. **Create composable** in `composables/`
6. **Build components** in `components/`
7. **Define routes** in `routes.ts`
8. **Export module** in `index.ts`
9. **Register routes** in `core/router/routes.ts`

---

## 📊 Module Communication Rules

### ✅ **Allowed**
- Feature modules → Shared components
- Feature modules → Core services
- Shared → Core utilities
- Any module → Core composables

### ❌ **Not Allowed**
- Feature module → Another feature module (creates coupling)
- Shared → Feature modules (breaks reusability)
- Core → Feature modules (breaks independence)

### 💡 **If modules need to share data:**
Use the global Pinia store or emit events through the router.

---

## 🎨 Example: Complete Dashboard Module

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
├── routes.ts                   # Route definitions
└── index.ts                    # Module public API
```

**This module is:**
- ✅ Self-contained
- ✅ Independently testable
- ✅ Lazy loadable
- ✅ Team-ownerable
- ✅ Easy to maintain

---

## 📚 Summary

The modular architecture organizes code into **three layers**:

1. **Core** (🔵) - Infrastructure everyone uses
2. **Shared** (🟠) - Reusable components
3. **Features** (🟢) - Business logic modules

Each feature module is **self-contained** with its own components, logic, data, and routes. This makes the codebase **scalable**, **maintainable**, and **team-friendly**.
