# Use Case Diagrams

## System Overview

```mermaid
graph TB
    subgraph "Actors"
        Admin[System Administrator]
        Manager[Manager]
        Operator[Agent Operator]
        KM[Knowledge Manager]
        Viewer[Viewer]
    end
    
    subgraph "Edite Front System"
        subgraph "Authentication"
            Login[Login]
            Logout[Logout]
        end
        
        subgraph "Agent Management"
            CreateAgent[Create Agent]
            ViewAgents[View Agents]
            UpdateAgent[Update Agent]
            DeleteAgent[Delete Agent]
        end
        
        subgraph "Conversation Management"
            ViewConversations[View Conversations]
            ViewConvDetails[View Conversation Details]
            FilterConversations[Filter Conversations]
            CloseConversation[Close Conversation]
        end
        
        subgraph "Dashboard & Analytics"
            ViewDashboard[View Dashboard]
            ViewKPIs[View KPIs]
            ViewCharts[View Charts]
            ExportData[Export Data]
        end
        
        subgraph "Knowledge Management"
            CreateKnowledge[Create Knowledge Item]
            ViewKnowledge[View Knowledge Items]
            UpdateKnowledge[Update Knowledge Item]
            DeleteKnowledge[Delete Knowledge Item]
        end
        
        subgraph "Organization Management"
            ManageOrgs[Manage Organizations]
            ManageUnits[Manage Organizational Units]
        end
    end
    
    %% Authentication
    Admin --> Login
    Manager --> Login
    Operator --> Login
    KM --> Login
    Viewer --> Login
    
    Admin --> Logout
    Manager --> Logout
    Operator --> Logout
    KM --> Logout
    Viewer --> Logout
    
    %% Agent Management
    Admin --> CreateAgent
    Admin --> ViewAgents
    Admin --> UpdateAgent
    Admin --> DeleteAgent
    Operator --> ViewAgents
    Operator --> UpdateAgent
    
    %% Conversation Management
    Admin --> ViewConversations
    Admin --> ViewConvDetails
    Admin --> FilterConversations
    Admin --> CloseConversation
    Manager --> ViewConversations
    Manager --> ViewConvDetails
    Manager --> FilterConversations
    Operator --> ViewConversations
    Operator --> ViewConvDetails
    Operator --> FilterConversations
    Operator --> CloseConversation
    
    %% Dashboard
    Admin --> ViewDashboard
    Admin --> ViewKPIs
    Admin --> ViewCharts
    Admin --> ExportData
    Manager --> ViewDashboard
    Manager --> ViewKPIs
    Manager --> ViewCharts
    Manager --> ExportData
    Viewer --> ViewDashboard
    Viewer --> ViewKPIs
    Viewer --> ViewCharts
    
    %% Knowledge Management
    Admin --> CreateKnowledge
    Admin --> ViewKnowledge
    Admin --> UpdateKnowledge
    Admin --> DeleteKnowledge
    KM --> CreateKnowledge
    KM --> ViewKnowledge
    KM --> UpdateKnowledge
    KM --> DeleteKnowledge
    
    %% Organization Management
    Admin --> ManageOrgs
    Admin --> ManageUnits
    Manager --> ManageUnits
    
    style Admin fill:#FF6B6B
    style Manager fill:#4ECDC4
    style Operator fill:#45B7D1
    style KM fill:#96CEB4
    style Viewer fill:#FFEAA7
```

## Detailed Use Cases

### UC-001: User Login

**Actor:** All Users  
**Preconditions:** User has valid credentials  
**Main Flow:**
1. User navigates to login page
2. System displays login form
3. User enters username and password
4. User clicks "Login" button
5. System validates credentials
6. System generates authentication token
7. System stores token in secure storage
8. System redirects user to dashboard

**Alternative Flows:**
- 5a. Invalid credentials
  - System displays error message
  - Return to step 3

**Postconditions:** User is authenticated and can access the system

---

### UC-002: View Dashboard

**Actor:** Administrator, Manager, Viewer  
**Preconditions:** User is authenticated  
**Main Flow:**
1. User navigates to dashboard
2. System fetches dashboard data from API
3. System checks cache for recent data
4. System displays KPI cards
5. System renders charts and graphs
6. User can filter by date range
7. System updates visualizations based on filters

**Alternative Flows:**
- 3a. Data is cached
  - System loads from cache (faster)
  - Skip API call
- 6a. API error
  - System displays error message
  - System shows cached data if available

**Postconditions:** User views current system metrics

---

### UC-003: Manage Agents

**Actor:** Administrator, Agent Operator  
**Preconditions:** User is authenticated with appropriate permissions  
**Main Flow:**
1. User navigates to agents page
2. System displays paginated list of agents
3. User can search/filter agents
4. User selects "Create Agent"
5. System displays agent form
6. User fills in agent details
7. User submits form
8. System validates input
9. System sends POST request to API
10. System displays success message
11. System refreshes agent list

**Alternative Flows:**
- 8a. Validation fails
  - System displays validation errors
  - Return to step 6
- 9a. API error
  - System displays error message
  - User can retry

**Postconditions:** New agent is created in the system

---

### UC-004: Filter Conversations

**Actor:** Administrator, Manager, Agent Operator  
**Preconditions:** User is authenticated  
**Main Flow:**
1. User navigates to conversations page
2. System displays conversation list
3. User selects filter options (date range, participant, status)
4. User applies filters
5. System sends filtered query to API
6. System displays filtered results
7. User can export filtered data

**Alternative Flows:**
- 5a. No results found
  - System displays "No conversations found" message

**Postconditions:** User views filtered conversation list

---

## Use Case Relationships

```mermaid
graph LR
    Login[Login] --> ViewDashboard[View Dashboard]
    Login --> ViewAgents[View Agents]
    Login --> ViewConversations[View Conversations]
    
    ViewAgents --> CreateAgent[Create Agent]
    ViewAgents --> UpdateAgent[Update Agent]
    ViewAgents --> DeleteAgent[Delete Agent]
    
    ViewConversations --> ViewConvDetails[View Conversation Details]
    ViewConversations --> FilterConversations[Filter Conversations]
    ViewConversations --> CloseConversation[Close Conversation]
    
    ViewDashboard --> ViewKPIs[View KPIs]
    ViewDashboard --> ViewCharts[View Charts]
    ViewDashboard --> ExportData[Export Data]
    
    style Login fill:#FFD93D
    style ViewDashboard fill:#6BCB77
    style ViewAgents fill:#4D96FF
    style ViewConversations fill:#FF6B9D
```

## Actor Permissions Matrix

| Use Case | Admin | Manager | Operator | KM | Viewer |
|----------|-------|---------|----------|-----|--------|
| Login | ✅ | ✅ | ✅ | ✅ | ✅ |
| View Dashboard | ✅ | ✅ | ❌ | ❌ | ✅ |
| Create Agent | ✅ | ❌ | ✅ | ❌ | ❌ |
| Update Agent | ✅ | ❌ | ✅ | ❌ | ❌ |
| Delete Agent | ✅ | ❌ | ❌ | ❌ | ❌ |
| View Conversations | ✅ | ✅ | ✅ | ❌ | ❌ |
| Close Conversation | ✅ | ❌ | ✅ | ❌ | ❌ |
| Manage Knowledge | ✅ | ❌ | ❌ | ✅ | ❌ |
| Manage Organizations | ✅ | ✅ | ❌ | ❌ | ❌ |
| Export Data | ✅ | ✅ | ❌ | ❌ | ❌ |
