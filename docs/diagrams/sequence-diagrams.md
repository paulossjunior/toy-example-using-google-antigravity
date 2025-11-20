# Sequence Diagrams

## Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant LoginForm
    participant AuthStore
    participant AuthService
    participant API
    participant Router
    
    User->>LoginForm: Enter credentials
    User->>LoginForm: Click "Login"
    LoginForm->>AuthStore: login(username, password)
    AuthStore->>AuthService: authenticate(credentials)
    AuthService->>API: POST /api-token-auth/
    
    alt Success
        API-->>AuthService: { token: "abc123" }
        AuthService-->>AuthStore: token
        AuthStore->>AuthStore: Store token in localStorage
        AuthStore-->>LoginForm: Success
        LoginForm->>Router: Navigate to /dashboard
        Router-->>User: Show Dashboard
    else Error
        API-->>AuthService: 401 Unauthorized
        AuthService-->>AuthStore: Error
        AuthStore-->>LoginForm: Error message
        LoginForm-->>User: Display error
    end
```

---

## Dashboard Data Loading Flow

```mermaid
sequenceDiagram
    actor User
    participant DashboardView
    participant useDashboardData
    participant DashboardStore
    participant DashboardService
    participant CacheService
    participant API
    
    User->>DashboardView: Navigate to /dashboard
    DashboardView->>useDashboardData: Composable initialized
    useDashboardData->>DashboardStore: fetchDashboard()
    DashboardStore->>DashboardService: getDashboard()
    
    DashboardService->>CacheService: get('dashboard')
    
    alt Cache Hit
        CacheService-->>DashboardService: Cached data (1-10ms)
        DashboardService-->>DashboardStore: Dashboard data
    else Cache Miss
        CacheService-->>DashboardService: null
        DashboardService->>API: GET /api/dashboard
        API-->>DashboardService: Response (50-100ms)
        DashboardService->>CacheService: set('dashboard', data, ttl: 300)
        DashboardService-->>DashboardStore: Dashboard data
    end
    
    DashboardStore->>DashboardStore: Update state
    DashboardStore-->>useDashboardData: Reactive update
    useDashboardData-->>DashboardView: Computed values
    DashboardView-->>User: Render KPIs & Charts
```

---

## Create Agent Flow

```mermaid
sequenceDiagram
    actor User
    participant AgentForm
    participant useUserForm
    participant UsersStore
    participant UsersService
    participant API
    participant CacheService
    
    User->>AgentForm: Fill form
    User->>AgentForm: Click "Submit"
    AgentForm->>AgentForm: Validate input
    
    alt Validation Success
        AgentForm->>useUserForm: submitForm(data)
        useUserForm->>UsersStore: createAgent(data)
        UsersStore->>UsersService: createAgent(data)
        UsersService->>API: POST /core/agente/
        
        alt API Success
            API-->>UsersService: { id: 123, ...data }
            UsersService->>CacheService: invalidateByTag('agents')
            UsersService-->>UsersStore: Created agent
            UsersStore->>UsersStore: Add to local state
            UsersStore-->>useUserForm: Success
            useUserForm-->>AgentForm: Success
            AgentForm-->>User: Show success message
            AgentForm->>AgentForm: Reset form
        else API Error
            API-->>UsersService: 400 Bad Request
            UsersService-->>UsersStore: Error
            UsersStore-->>useUserForm: Error
            useUserForm-->>AgentForm: Error message
            AgentForm-->>User: Display error
        end
    else Validation Error
        AgentForm-->>User: Display validation errors
    end
```

---

## Conversation Filtering Flow

```mermaid
sequenceDiagram
    actor User
    participant ConversationList
    participant useConversations
    participant ConversationStore
    participant ConversationService
    participant API
    
    User->>ConversationList: Select date range
    User->>ConversationList: Click "Apply Filters"
    
    ConversationList->>useConversations: applyFilters(filters)
    useConversations->>ConversationStore: fetchConversations(filters)
    ConversationStore->>ConversationService: getConversations(filters)
    
    ConversationService->>API: GET /discussao/conversa/?iniciada_em__gte=...&iniciada_em__lte=...
    
    alt Success
        API-->>ConversationService: { count: 50, results: [...] }
        ConversationService-->>ConversationStore: Filtered conversations
        ConversationStore->>ConversationStore: Update state
        ConversationStore-->>useConversations: Reactive update
        useConversations-->>ConversationList: Filtered data
        ConversationList-->>User: Display filtered list
    else No Results
        API-->>ConversationService: { count: 0, results: [] }
        ConversationService-->>ConversationStore: Empty array
        ConversationStore-->>useConversations: Empty data
        useConversations-->>ConversationList: No data
        ConversationList-->>User: "No conversations found"
    end
```

---

## Cache Interaction Flow

```mermaid
sequenceDiagram
    participant Service
    participant CacheService
    participant MemoryCache
    participant IndexedDB
    participant API
    
    Service->>CacheService: get('key')
    
    CacheService->>MemoryCache: Check memory
    alt Memory Hit
        MemoryCache-->>CacheService: Data (1-5ms)
        CacheService-->>Service: Cached data
    else Memory Miss
        MemoryCache-->>CacheService: null
        CacheService->>IndexedDB: Check IndexedDB
        
        alt IndexedDB Hit
            IndexedDB-->>CacheService: Data (5-10ms)
            CacheService->>MemoryCache: Promote to memory
            CacheService-->>Service: Cached data
        else Complete Miss
            IndexedDB-->>CacheService: null
            CacheService-->>Service: null
            Service->>API: Fetch from API
            API-->>Service: Data (50-500ms)
            Service->>CacheService: set('key', data)
            CacheService->>MemoryCache: Store
            CacheService->>IndexedDB: Store
            CacheService-->>Service: Stored
        end
    end
```

---

## Error Handling Flow

```mermaid
sequenceDiagram
    actor User
    participant Component
    participant Composable
    participant Store
    participant Service
    participant API
    
    User->>Component: Trigger action
    Component->>Composable: Call method
    Composable->>Store: Dispatch action
    Store->>Service: API call
    Service->>API: HTTP Request
    
    alt Network Error
        API-->>Service: Network timeout
        Service->>Service: Catch error
        Service-->>Store: throw NetworkError
        Store->>Store: Set error state
        Store-->>Composable: Error state updated
        Composable-->>Component: Reactive error
        Component-->>User: "Network error. Please check your connection."
    else 401 Unauthorized
        API-->>Service: 401 Response
        Service->>Service: Catch error
        Service->>Service: Clear auth token
        Service-->>Store: throw AuthError
        Store-->>Composable: Auth error
        Composable->>Composable: Redirect to login
        Component-->>User: Redirect to login page
    else 500 Server Error
        API-->>Service: 500 Response
        Service->>Service: Catch error
        Service-->>Store: throw ServerError
        Store->>Store: Set error state
        Store-->>Composable: Error state updated
        Composable-->>Component: Reactive error
        Component-->>User: "Server error. Please try again later."
    end
```

---

## Real-time Update Flow (Future Enhancement)

```mermaid
sequenceDiagram
    participant WebSocket
    participant EventBus
    participant Store
    participant Component
    actor User
    
    WebSocket->>EventBus: New message event
    EventBus->>Store: updateConversation(data)
    Store->>Store: Update reactive state
    Store-->>Component: State change detected
    Component->>Component: Re-render
    Component-->>User: Show notification
    Component-->>User: Update UI
```

---

## Logout Flow

```mermaid
sequenceDiagram
    actor User
    participant Header
    participant AuthStore
    participant CacheService
    participant Router
    
    User->>Header: Click "Logout"
    Header->>AuthStore: logout()
    AuthStore->>AuthStore: Clear token from localStorage
    AuthStore->>CacheService: clear()
    CacheService->>CacheService: Clear all caches
    AuthStore->>AuthStore: Reset state
    AuthStore-->>Header: Logged out
    Header->>Router: Navigate to /login
    Router-->>User: Show login page
```

## Summary

These sequence diagrams illustrate:

- **Authentication**: Token-based login flow
- **Data Loading**: Cache-first strategy with API fallback
- **CRUD Operations**: Create agent with validation and cache invalidation
- **Filtering**: Dynamic query building and execution
- **Caching**: Multi-layer cache strategy (Memory → IndexedDB → API)
- **Error Handling**: Comprehensive error propagation and user feedback
- **Real-time**: Future WebSocket integration pattern
- **Logout**: Complete session cleanup
