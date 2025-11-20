# Component Architecture Diagram

## System Component Overview

```mermaid
graph TB
    subgraph "Browser"
        subgraph "Edite Front Application"
            subgraph "Core Layer"
                Router[Router]
                APIClient[API Client]
                CacheManager[Cache Manager]
                A11yUtils[Accessibility Utils]
                AppLayout[App Layout]
            end
            
            subgraph "Shared Layer"
                UIComponents[UI Components]
                FormComponents[Form Components]
                DataComponents[Data Components]
                Validators[Validators]
                Formatters[Formatters]
            end
            
            subgraph "Feature Modules"
                Dashboard[Dashboard Module]
                Users[Users Module]
                Auth[Auth Module]
                Conversations[Conversations Module]
                Knowledge[Knowledge Module]
            end
        end
        
        LocalStorage[(Local Storage)]
        IndexedDB[(IndexedDB)]
    end
    
    subgraph "Backend Services"
        API[Django REST API]
        Database[(PostgreSQL)]
    end
    
    subgraph "External Services"
        CDN[CDN]
        AuthService[Auth Service]
    end
    
    %% Dependencies
    Dashboard --> UIComponents
    Dashboard --> FormComponents
    Dashboard --> DataComponents
    Users --> UIComponents
    Users --> FormComponents
    Auth --> UIComponents
    Auth --> FormComponents
    Conversations --> UIComponents
    Conversations --> DataComponents
    Knowledge --> UIComponents
    Knowledge --> FormComponents
    
    UIComponents --> A11yUtils
    FormComponents --> Validators
    DataComponents --> Formatters
    
    Dashboard --> Router
    Users --> Router
    Auth --> Router
    Conversations --> Router
    Knowledge --> Router
    
    Dashboard --> APIClient
    Users --> APIClient
    Auth --> APIClient
    Conversations --> APIClient
    Knowledge --> APIClient
    
    APIClient --> CacheManager
    CacheManager --> LocalStorage
    CacheManager --> IndexedDB
    
    APIClient --> API
    API --> Database
    
    AppLayout --> CDN
    Auth --> AuthService
    
    style Core fill:#2196F3,color:#fff
    style Shared fill:#FF9800,color:#fff
    style Dashboard fill:#4CAF50,color:#fff
    style Users fill:#4CAF50,color:#fff
    style Auth fill:#4CAF50,color:#fff
    style Conversations fill:#4CAF50,color:#fff
    style Knowledge fill:#4CAF50,color:#fff
```

---

## Module Dependencies

```mermaid
graph LR
    subgraph "Layer 3: Features"
        F1[Dashboard]
        F2[Users]
        F3[Auth]
        F4[Conversations]
        F5[Knowledge]
    end
    
    subgraph "Layer 2: Shared"
        S1[UI Components]
        S2[Form Components]
        S3[Data Components]
        S4[Composables]
        S5[Utils]
    end
    
    subgraph "Layer 1: Core"
        C1[Router]
        C2[API Client]
        C3[Cache Service]
        C4[Storage Service]
        C5[Accessibility]
    end
    
    F1 --> S1
    F1 --> S3
    F2 --> S1
    F2 --> S2
    F3 --> S1
    F3 --> S2
    F4 --> S1
    F4 --> S3
    F5 --> S1
    F5 --> S2
    
    S1 --> C5
    S2 --> S5
    S3 --> S5
    S4 --> C2
    S4 --> C3
    
    F1 --> C1
    F1 --> C2
    F2 --> C1
    F2 --> C2
    F3 --> C1
    F3 --> C2
    F4 --> C1
    F4 --> C2
    F5 --> C1
    F5 --> C2
    
    C2 --> C3
    C3 --> C4
    
    style F1 fill:#4CAF50
    style F2 fill:#4CAF50
    style F3 fill:#4CAF50
    style F4 fill:#4CAF50
    style F5 fill:#4CAF50
    style S1 fill:#FF9800
    style S2 fill:#FF9800
    style S3 fill:#FF9800
    style S4 fill:#FF9800
    style S5 fill:#FF9800
    style C1 fill:#2196F3
    style C2 fill:#2196F3
    style C3 fill:#2196F3
    style C4 fill:#2196F3
    style C5 fill:#2196F3
```

---

## Component Interfaces

### Core Components

#### Router
**Provides:**
- Route navigation
- Route guards
- Route parameters
- Navigation history

**Dependencies:**
- None (foundation layer)

**Used by:**
- All feature modules
- App layout

---

#### API Client
**Provides:**
- HTTP request/response handling
- Request interceptors
- Response transformers
- Error handling

**Dependencies:**
- Cache Service
- Storage Service (for auth tokens)

**Used by:**
- All feature module services

---

#### Cache Manager
**Provides:**
- Multi-layer caching (Memory + IndexedDB)
- TTL management
- Cache invalidation
- Tag-based invalidation

**Dependencies:**
- Storage Service

**Used by:**
- API Client
- Feature services

---

### Shared Components

#### UI Components
**Exports:**
- BaseButton
- BaseCard
- BaseModal
- BaseSpinner
- BaseAlert
- BaseBadge

**Dependencies:**
- Accessibility Utils

**Used by:**
- All feature modules

---

#### Form Components
**Exports:**
- BaseInput
- BaseSelect
- BaseCheckbox
- BaseRadio
- FormField
- FormGroup

**Dependencies:**
- Validators
- Accessibility Utils

**Used by:**
- Dashboard (filters)
- Users (forms)
- Auth (login/register)
- Knowledge (forms)

---

#### Data Components
**Exports:**
- BaseTable
- BasePagination
- BaseList
- DataGrid

**Dependencies:**
- Formatters
- UI Components

**Used by:**
- Dashboard (data display)
- Users (user list)
- Conversations (conversation list)
- Knowledge (knowledge list)

---

### Feature Modules

#### Dashboard Module
**Components:**
- DashboardView
- KpiCard
- ChartWidget
- StatsOverview

**Services:**
- DashboardService

**Stores:**
- DashboardStore

**Composables:**
- useDashboardData
- useCharts

**Dependencies:**
- UI Components (BaseCard, BaseSpinner)
- Data Components (BaseTable)
- API Client
- Router

---

#### Users Module
**Components:**
- UsersList
- UserCard
- UserForm
- UserDetails

**Services:**
- UsersService

**Stores:**
- UsersStore

**Composables:**
- useUsers
- useUserForm

**Dependencies:**
- UI Components (BaseButton, BaseCard)
- Form Components (BaseInput, FormField)
- Data Components (BaseTable, BasePagination)
- API Client
- Router

---

#### Auth Module
**Components:**
- LoginForm
- RegisterForm
- ForgotPassword

**Services:**
- AuthService

**Stores:**
- AuthStore

**Composables:**
- useAuth
- useLogin

**Dependencies:**
- UI Components (BaseButton, BaseAlert)
- Form Components (BaseInput, FormField)
- API Client
- Router
- Storage Service

---

## Data Flow Between Components

```mermaid
flowchart TD
    User[User Interaction] --> Component[Vue Component]
    Component --> Composable[Composable]
    Composable --> Store[Pinia Store]
    Store --> Service[Service Layer]
    Service --> Cache{Cache Check}
    
    Cache -->|Hit| CacheReturn[Return Cached Data]
    Cache -->|Miss| API[API Call]
    
    API --> Transform[Transform Data]
    Transform --> UpdateCache[Update Cache]
    UpdateCache --> UpdateStore[Update Store]
    CacheReturn --> UpdateStore
    
    UpdateStore --> ReactiveUpdate[Reactive Update]
    ReactiveUpdate --> Component
    Component --> Render[Render UI]
    Render --> User
    
    style Component fill:#4CAF50
    style Composable fill:#FF9800
    style Store fill:#2196F3
    style Service fill:#9C27B0
    style Cache fill:#FFC107
```

---

## Component Communication Patterns

### 1. Parent-Child Communication
```
Parent Component
    ↓ props
Child Component
    ↑ events
Parent Component
```

### 2. Sibling Communication
```
Component A → Store ← Component B
```

### 3. Global State
```
Any Component → Pinia Store → Any Component
```

### 4. Event Bus (Legacy, avoid)
```
Component A → Event Bus → Component B
```

---

## Deployment Components

```mermaid
graph TB
    subgraph "Production Environment"
        subgraph "CDN"
            StaticAssets[Static Assets]
            JSBundles[JS Bundles]
            CSSFiles[CSS Files]
            Images[Images]
        end
        
        subgraph "Web Server"
            SPA[SPA Entry Point]
            ServiceWorker[Service Worker]
        end
        
        subgraph "API Server"
            API[Django REST API]
            Database[(PostgreSQL)]
        end
    end
    
    Browser[User Browser] --> CDN
    Browser --> SPA
    SPA --> ServiceWorker
    SPA --> API
    API --> Database
    
    style CDN fill:#FF9800
    style SPA fill:#4CAF50
    style API fill:#2196F3
```

---

## Summary

The component architecture provides:

- ✅ **Clear separation of concerns** - Three distinct layers
- ✅ **Unidirectional dependencies** - Features depend on Shared, Shared depends on Core
- ✅ **Reusability** - Shared components used across features
- ✅ **Testability** - Each component can be tested in isolation
- ✅ **Scalability** - New features can be added without modifying existing code
- ✅ **Performance** - Caching and lazy loading built-in
