# Core Concepts: Modular Architecture

## Self-Contained Modules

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

## Three-Layer Architecture

The system is organized into three distinct layers:

### Layer 1: Core Module 🔵
**Purpose:** Infrastructure that all modules use

- **Layout System**: Header, Sidebar, Footer
- **API Client**: Axios instance with interceptors
- **Caching**: Multi-layer cache (Memory → IndexedDB)
- **Accessibility**: Focus management, screen reader support
- **Router**: Centralized routing configuration

### Layer 2: Shared Module 🟠
**Purpose:** Reusable UI components used across features

- **UI Components**: Button, Card, Modal, Badge
- **Form Components**: Input, Select, Checkbox, Radio
- **Data Components**: Table, Pagination, List
- **Utilities**: Validators, formatters, helpers

### Layer 3: Feature Modules 🟢
**Purpose:** Business logic and feature-specific code

- **Dashboard**: Analytics, KPIs, charts
- **Users**: User management, profiles
- **Auth**: Login, registration, password reset
- **Settings**: User preferences, configuration

## Key Benefits

### ✅ Separation of Concerns
Each module handles its own:
- UI (components)
- Logic (composables)
- Data (stores)
- API (services)

### ✅ Scalability
- Add new features without touching existing code
- Teams can work on different modules independently
- Clear boundaries prevent conflicts

### ✅ Reusability
- Shared components used across all features
- Core utilities available to all modules
- Consistent patterns

### ✅ Maintainability
- Easy to find code (everything for a feature in one place)
- Clear dependencies
- Isolated testing

### ✅ Performance
- Lazy load modules on demand
- Code splitting per module
- Smaller initial bundle

## Module Communication Rules

### ✅ Allowed
- Feature modules → Shared components
- Feature modules → Core services
- Shared → Core utilities
- Any module → Core composables

### ❌ Not Allowed
- Feature module → Another feature module (creates coupling)
- Shared → Feature modules (breaks reusability)
- Core → Feature modules (breaks independence)

### 💡 If modules need to share data:
Use the global Pinia store or emit events through the router.
