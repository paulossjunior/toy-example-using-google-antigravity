# Design Patterns & Best Practices

This document outlines the design patterns and best practices implemented in this project.

## 🎯 Design Patterns Used

### 1. **Module Pattern** (Architecture Level)
- **Where**: Entire project structure
- **Why**: Encapsulation and separation of concerns
- **Example**: Each feature module (`dashboard/`, `users/`) is self-contained

### 2. **Composition Pattern** (Vue 3)
- **Where**: All components use Composition API
- **Why**: Better code reuse and type inference
- **Example**: `useDashboardData()`, `useResponsive()`

### 3. **Strategy Pattern**
- **Where**: `useQuery` composable
- **Why**: Different caching strategies (memory, IndexedDB, API)
- **Example**: Multi-layer cache with fallback strategies

### 4. **Observer Pattern**
- **Where**: Pinia stores, `useAnnouncer`
- **Why**: Reactive state management and notifications
- **Example**: Dashboard store notifies components of data changes

### 5. **Decorator Pattern**
- **Where**: `useDebounce` composable
- **Why**: Add behavior to functions without modifying them
- **Example**: Debouncing user input

### 6. **Command Pattern**
- **Where**: `useFocusTrap` composable
- **Why**: Encapsulate focus management actions
- **Example**: `activate()` and `deactivate()` commands

### 7. **Compound Component Pattern**
- **Where**: `FormField` component
- **Why**: Flexible, composable form fields
- **Example**: FormField wraps any input with label, hint, error

### 8. **Singleton Pattern**
- **Where**: `apiClient`, `cacheService`
- **Why**: Single instance for API and cache management
- **Example**: One Axios instance with shared interceptors

### 9. **Factory Pattern**
- **Where**: Component creation in routes
- **Why**: Lazy loading and code splitting
- **Example**: `() => import('./DashboardView.vue')`

## ✅ Best Practices

### Component Design

#### ✅ **DO: Single Responsibility**
```vue
<!-- Good: KpiCard only displays KPI data -->
<KpiCard :kpi="kpi" />
```

#### ❌ **DON'T: Multiple Responsibilities**
```vue
<!-- Bad: Component fetches AND displays data -->
<KpiCard url="/api/kpis" />
```

---

#### ✅ **DO: Props Down, Events Up**
```vue
<!-- Parent -->
<BaseButton @click="handleClick">Click</BaseButton>

<!-- Child emits event -->
emit('click', event)
```

#### ❌ **DON'T: Mutate Props**
```vue
<!-- Bad: Mutating prop directly -->
props.value = newValue
```

---

#### ✅ **DO: Composition Over Inheritance**
```typescript
// Good: Composable functions
const { data, loading } = useDashboardData()
const { isMobile } = useResponsive()
```

#### ❌ **DON'T: Deep Component Hierarchies**
```vue
<!-- Bad: Too many nested components -->
<GrandParent>
  <Parent>
    <Child>
      <GrandChild>
```

---

### State Management

#### ✅ **DO: Centralized State in Stores**
```typescript
// Good: Store manages state
export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardData | null>(null)
  // ...
})
```

#### ❌ **DON'T: Prop Drilling**
```vue
<!-- Bad: Passing props through many levels -->
<Parent :data="data">
  <Child :data="data">
    <GrandChild :data="data">
```

---

### Performance

#### ✅ **DO: Lazy Loading**
```typescript
// Good: Lazy load routes
{
  path: '/dashboard',
  component: () => import('./DashboardView.vue')
}
```

#### ❌ **DON'T: Import Everything Upfront**
```typescript
// Bad: Imports all modules immediately
import DashboardView from './DashboardView.vue'
import UsersView from './UsersView.vue'
// ... 50 more imports
```

---

#### ✅ **DO: Memoization**
```typescript
// Good: Computed values are cached
const kpis = computed(() => data.value?.kpis || [])
```

#### ❌ **DON'T: Recalculate in Template**
```vue
<!-- Bad: Filters on every render -->
<div v-for="item in items.filter(i => i.active)">
```

---

### Accessibility

#### ✅ **DO: Semantic HTML**
```vue
<!-- Good: Semantic elements -->
<header>
  <nav aria-label="Main navigation">
    <ul role="list">
```

#### ❌ **DON'T: Div Soup**
```vue
<!-- Bad: Non-semantic divs -->
<div class="header">
  <div class="nav">
    <div class="list">
```

---

#### ✅ **DO: ARIA Labels**
```vue
<!-- Good: Clear labels -->
<button aria-label="Close dialog">×</button>
<input aria-describedby="hint-id">
```

#### ❌ **DON'T: Missing Labels**
```vue
<!-- Bad: No label -->
<button>×</button>
<input placeholder="Enter name">
```

---

### TypeScript

#### ✅ **DO: Type Everything**
```typescript
// Good: Explicit types
interface KPI {
  id: string
  title: string
  value: number
}

const kpi: KPI = { ... }
```

#### ❌ **DON'T: Use `any`**
```typescript
// Bad: Loses type safety
const data: any = fetchData()
```

---

## 🚫 Anti-Patterns to Avoid

### 1. **God Components**
❌ Components that do everything
✅ Split into smaller, focused components

### 2. **Prop Drilling**
❌ Passing props through many levels
✅ Use Pinia stores or provide/inject

### 3. **Tight Coupling**
❌ Components depend on specific implementations
✅ Use interfaces and dependency injection

### 4. **Magic Numbers**
❌ Hard-coded values everywhere
✅ Use CSS variables and constants

### 5. **Premature Optimization**
❌ Optimizing before measuring
✅ Profile first, then optimize

### 6. **Callback Hell**
❌ Nested callbacks
✅ Use async/await

### 7. **Mutating Props**
❌ Changing prop values directly
✅ Emit events to parent

### 8. **Not Using Keys in Lists**
❌ `v-for` without `:key`
✅ Always provide unique keys

## 📊 Component Reusability Checklist

- [ ] Single responsibility
- [ ] Props are typed
- [ ] Events are documented
- [ ] Slots for flexibility
- [ ] Accessible (ARIA, semantic HTML)
- [ ] Responsive (mobile-first)
- [ ] Themeable (CSS variables)
- [ ] Testable (pure logic in composables)

## 🎨 Example: Reusable Component

```vue
<template>
  <BaseCard>
    <template #header>
      <h3>{{ title }}</h3>
    </template>
    
    <slot />
    
    <template #footer>
      <BaseButton @click="$emit('action')">
        {{ actionLabel }}
      </BaseButton>
    </template>
  </BaseCard>
</template>

<script setup lang="ts">
// ✅ Props are typed
interface Props {
  title: string
  actionLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  actionLabel: 'Submit'
})

// ✅ Events are defined
const emit = defineEmits<{
  action: []
}>()
</script>
```

## 📚 Resources

- [Vue 3 Style Guide](https://vuejs.org/style-guide/)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
