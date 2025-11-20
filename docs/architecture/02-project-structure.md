# Project Structure

## Complete Directory Structure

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
├── tests/
│   ├── setup.ts
│   └── utils/
│       └── test-utils.ts
│
├── docs/
│   ├── SRS-IEEE-830.md
│   ├── architecture/
│   ├── diagrams/
│   └── API-DOCUMENTATION.md
│
├── public/
├── package.json
├── vite.config.ts
├── vitest.config.ts
├── tsconfig.json
└── index.html
```

## Directory Naming Conventions

- **Modules**: lowercase, singular (e.g., `dashboard`, `user`)
- **Components**: PascalCase (e.g., `DashboardView.vue`, `BaseButton.vue`)
- **Composables**: camelCase with `use` prefix (e.g., `useDashboardData.ts`)
- **Services**: camelCase with `.service` suffix (e.g., `api.service.ts`)
- **Stores**: camelCase with `.store` suffix (e.g., `dashboard.store.ts`)
- **Types**: camelCase with `.types` suffix (e.g., `dashboard.types.ts`)
- **Tests**: Same name as file with `.test` or `.spec` suffix

## File Organization Rules

1. **Group by feature**, not by file type
2. **Keep related files together** in the same module
3. **Export through index.ts** for clean imports
4. **Use `__tests__` folder** for test files next to source
5. **Separate concerns** (components, logic, data, API)
