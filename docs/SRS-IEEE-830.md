# Software Requirements Specification (SRS)
## Edite Front - Management Panel System

**Document Version:** 1.0  
**Date:** November 20, 2025  
**Prepared by:** Development Team  
**IEEE Standard:** IEEE 830-1998

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [Specific Requirements](#3-specific-requirements)
4. [Appendices](#4-appendices)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) describes the functional and non-functional requirements for the Edite Front management panel system. The system is a web-based application built with Vue.js 3 that provides a comprehensive interface for managing agents, conversations, knowledge items, and organizational units.

**Intended Audience:**
- Development team members
- Project managers
- Quality assurance engineers
- System administrators
- End users and stakeholders

### 1.2 Scope

**Product Name:** Edite Front - Management Panel

**Product Description:**  
Edite Front is a modern, modular web application that serves as a management dashboard for the Painelagentes system. It provides interfaces for:

- Managing human and artificial agents
- Tracking and analyzing conversations
- Organizing knowledge items and documents
- Managing organizational structures
- Viewing analytics and KPIs through interactive dashboards

**Benefits:**
- Centralized management of all system entities
- Real-time analytics and reporting
- Accessible interface (WCAG 2.1 compliant)
- High performance (sub-100ms query response)
- Mobile and desktop responsive design

**Goals:**
- Provide intuitive user interface for system management
- Enable efficient data visualization and analysis
- Ensure accessibility for all users
- Maintain high performance standards
- Support scalable modular architecture

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|------------|
| **API** | Application Programming Interface |
| **ARIA** | Accessible Rich Internet Applications |
| **CRUD** | Create, Read, Update, Delete |
| **KPI** | Key Performance Indicator |
| **SPA** | Single Page Application |
| **SRS** | Software Requirements Specification |
| **TDD** | Test-Driven Development |
| **TTL** | Time To Live (cache expiration) |
| **UML** | Unified Modeling Language |
| **WCAG** | Web Content Accessibility Guidelines |
| **Agente** | An entity (human or artificial) that participates in conversations |
| **Conversa** | A conversation session between a questioner and responder |
| **Mensagem** | A message within a conversation |
| **Item Conhecimento** | Knowledge item or document |
| **Edital** | Public notice or announcement |

### 1.4 References

- IEEE Std 830-1998: IEEE Recommended Practice for Software Requirements Specifications
- WCAG 2.1: Web Content Accessibility Guidelines
- Vue.js 3 Documentation: https://vuejs.org/
- Swagger API Specification: `swagger.json` (included in project)
- Modular Architecture Guide: `MODULAR-ARCHITECTURE-GUIDE.md`

### 1.5 Overview

This SRS is organized into four main sections:

1. **Introduction** - Provides context and scope
2. **Overall Description** - Describes product perspective, functions, and constraints
3. **Specific Requirements** - Details functional and non-functional requirements
4. **Appendices** - Contains supporting diagrams and documentation

---

## 2. Overall Description

### 2.1 Product Perspective

Edite Front is a frontend web application that interfaces with a Django REST API backend (Painelagentes). The system architecture follows a three-layer modular design:

```mermaid
graph TB
    subgraph "Frontend - Edite Front"
        UI[Vue.js 3 SPA]
        Core[Core Module]
        Shared[Shared Components]
        Features[Feature Modules]
    end
    
    subgraph "Backend - Painelagentes"
        API[Django REST API]
        DB[(PostgreSQL)]
    end
    
    subgraph "External Services"
        CDN[CDN / Static Assets]
        Auth[Authentication Service]
    end
    
    UI --> Core
    Core --> Shared
    Shared --> Features
    
    UI <-->|HTTP/REST| API
    API <--> DB
    UI <--> CDN
    UI <--> Auth
    
    style UI fill:#4CAF50
    style API fill:#2196F3
    style DB fill:#FF9800
```

**System Interfaces:**
- RESTful API communication with backend
- Browser-based user interface
- Local storage for caching and preferences
- IndexedDB for offline data persistence

**User Interfaces:**
- Responsive web interface (mobile and desktop)
- Dashboard with KPIs and charts
- CRUD interfaces for all entities
- Accessible navigation and controls

**Hardware Interfaces:**
- Standard web browser (Chrome, Firefox, Safari, Edge)
- Minimum screen resolution: 320px (mobile) to 1920px+ (desktop)

**Software Interfaces:**
- Vue.js 3.4+
- Vue Router 4.2+
- Pinia 2.1+ (state management)
- Axios 1.13+ (HTTP client)
- Vite 5.0+ (build tool)

**Communication Interfaces:**
- HTTP/HTTPS protocol
- JSON data format
- WebSocket (future enhancement for real-time updates)

### 2.2 Product Functions

The system provides the following major functions:

#### 2.2.1 Agent Management
- Create, read, update, and delete agents (human and artificial)
- Classify agents by role (questioner/responder)
- Track agent contact information
- Filter and search agents

#### 2.2.2 Conversation Management
- View conversation history
- Track conversation sessions
- Monitor conversation status (active/closed)
- Filter conversations by date range, participant, status
- View conversation analytics

#### 2.2.3 Message Management
- View messages within conversations
- Track message metadata and payload
- Associate knowledge items with messages
- Search message content

#### 2.2.4 Knowledge Management
- Manage knowledge items and documents
- Organize items by organizational unit
- Upload and manage files
- Track metadata and tags

#### 2.2.5 Organizational Management
- Manage organizations and organizational units
- Assign responsibilities
- Track contact information
- Hierarchical organization structure

#### 2.2.6 Dashboard and Analytics
- Display KPIs (total conversations, active users, response times)
- Visualize data with charts and graphs
- Filter data by date ranges
- Export reports

#### 2.2.7 User Authentication
- Secure login/logout
- Token-based authentication
- Session management
- Password reset functionality

### 2.3 User Characteristics

**Primary Users:**

| User Type | Technical Expertise | Responsibilities |
|-----------|---------------------|------------------|
| **System Administrator** | High | Full system access, user management, configuration |
| **Manager** | Medium | View analytics, manage organizational units, oversee operations |
| **Agent Operator** | Medium | Manage agents, conversations, and messages |
| **Knowledge Manager** | Medium | Manage knowledge items and documents |
| **Viewer** | Low | Read-only access to dashboards and reports |

**Accessibility Requirements:**
- Support for screen readers
- Keyboard-only navigation
- High contrast mode
- Adjustable font sizes
- WCAG 2.1 Level AA compliance

### 2.4 Constraints

**Technical Constraints:**
- Must run in modern web browsers (last 2 versions)
- Must work on mobile devices (iOS, Android)
- Must maintain sub-100ms query response time
- Must support offline caching for improved performance

**Regulatory Constraints:**
- Must comply with WCAG 2.1 accessibility standards
- Must protect user data and privacy
- Must implement secure authentication

**Design Constraints:**
- Must follow modular architecture pattern
- Must use Vue.js 3 Composition API
- Must implement TypeScript for type safety
- Must follow Material Design principles

**Performance Constraints:**
- Initial page load: < 3 seconds
- API response time: < 100ms (cached) / < 500ms (uncached)
- Lighthouse performance score: > 90
- Lighthouse accessibility score: > 90

### 2.5 Assumptions and Dependencies

**Assumptions:**
- Users have access to modern web browsers
- Backend API is available and functional
- Network connectivity is generally reliable
- Users have basic computer literacy

**Dependencies:**
- Django REST API backend (Painelagentes)
- PostgreSQL database
- Authentication service
- CDN for static assets (production)
- npm package registry for dependencies

---

## 3. Specific Requirements

### 3.1 Functional Requirements

#### 3.1.1 Agent Management (FR-AM)

**FR-AM-001: Create Agent**
- **Description:** System shall allow users to create new agents
- **Input:** Agent name, contact, role (questioner/responder), type (human/artificial)
- **Processing:** Validate input, send POST request to `/core/agente/`
- **Output:** Created agent with unique ID
- **Priority:** High

**FR-AM-002: View Agent List**
- **Description:** System shall display paginated list of agents
- **Input:** Optional filters (name, role, type), pagination parameters
- **Processing:** Fetch from `/core/agente/`, apply filters, paginate results
- **Output:** List of agents with pagination controls
- **Priority:** High

**FR-AM-003: Update Agent**
- **Description:** System shall allow users to update existing agents
- **Input:** Agent ID, updated fields
- **Processing:** Validate input, send PUT/PATCH to `/core/agente/{id}/`
- **Output:** Updated agent data
- **Priority:** High

**FR-AM-004: Delete Agent**
- **Description:** System shall allow users to delete agents
- **Input:** Agent ID, confirmation
- **Processing:** Send DELETE to `/core/agente/{id}/`
- **Output:** Success confirmation
- **Priority:** Medium

**FR-AM-005: Search Agents**
- **Description:** System shall provide search functionality
- **Input:** Search query
- **Processing:** Send search parameter to API
- **Output:** Filtered agent list
- **Priority:** Medium

#### 3.1.2 Conversation Management (FR-CM)

**FR-CM-001: View Conversations**
- **Description:** System shall display conversation list
- **Input:** Optional filters (date range, participant, status)
- **Processing:** Fetch from `/discussao/conversa/`
- **Output:** Paginated conversation list
- **Priority:** High

**FR-CM-002: View Conversation Details**
- **Description:** System shall show detailed conversation view
- **Input:** Conversation ID
- **Processing:** Fetch from `/discussao/conversa/{id}/`
- **Output:** Conversation details with messages
- **Priority:** High

**FR-CM-003: Filter by Date Range**
- **Description:** System shall filter conversations by date
- **Input:** Start date, end date
- **Processing:** Apply date filters to API query
- **Output:** Filtered conversation list
- **Priority:** High

**FR-CM-004: Close Conversation**
- **Description:** System shall allow closing conversations
- **Input:** Conversation ID
- **Processing:** Update `encerrada_em` field
- **Output:** Updated conversation status
- **Priority:** Medium

#### 3.1.3 Dashboard and Analytics (FR-DA)

**FR-DA-001: Display KPIs**
- **Description:** System shall show key performance indicators
- **Input:** Date range filter
- **Processing:** Aggregate data from API
- **Output:** KPI cards (total conversations, active users, avg response time)
- **Priority:** High

**FR-DA-002: Render Charts**
- **Description:** System shall visualize data with charts
- **Input:** Chart type, data parameters
- **Processing:** Process data for chart library
- **Output:** Interactive charts (line, bar, pie)
- **Priority:** High

**FR-DA-003: Filter Dashboard Data**
- **Description:** System shall allow filtering dashboard by date
- **Input:** Date range
- **Processing:** Refresh all widgets with filtered data
- **Output:** Updated dashboard
- **Priority:** Medium

**FR-DA-004: Export Data**
- **Description:** System shall allow exporting dashboard data
- **Input:** Export format (CSV, PDF)
- **Processing:** Generate export file
- **Output:** Downloadable file
- **Priority:** Low

#### 3.1.4 Authentication (FR-AUTH)

**FR-AUTH-001: User Login**
- **Description:** System shall authenticate users
- **Input:** Username, password
- **Processing:** POST to `/api-token-auth/`, store token
- **Output:** Authentication token, redirect to dashboard
- **Priority:** Critical

**FR-AUTH-002: User Logout**
- **Description:** System shall allow users to logout
- **Input:** Logout action
- **Processing:** Clear token, clear session
- **Output:** Redirect to login page
- **Priority:** High

**FR-AUTH-003: Session Management**
- **Description:** System shall maintain user session
- **Input:** Authentication token
- **Processing:** Include token in API requests
- **Output:** Authenticated API access
- **Priority:** Critical

**FR-AUTH-004: Token Refresh**
- **Description:** System shall refresh expired tokens
- **Input:** Expired token
- **Processing:** Request new token or redirect to login
- **Output:** New token or login prompt
- **Priority:** High

### 3.2 Non-Functional Requirements

#### 3.2.1 Performance Requirements (NFR-PERF)

**NFR-PERF-001: Page Load Time**
- Initial page load shall complete within 3 seconds on 3G connection
- Subsequent navigation shall complete within 1 second

**NFR-PERF-002: API Response Time**
- Cached queries shall respond within 100ms
- Uncached queries shall respond within 500ms
- 95th percentile response time shall be under 1 second

**NFR-PERF-003: Caching**
- System shall implement multi-layer caching (memory + IndexedDB)
- Cache hit rate shall exceed 70% for repeated queries
- Cache shall respect TTL settings

**NFR-PERF-004: Bundle Size**
- Initial JavaScript bundle shall be under 500KB (gzipped)
- Code splitting shall be implemented for routes
- Lazy loading shall be used for non-critical components

#### 3.2.2 Accessibility Requirements (NFR-A11Y)

**NFR-A11Y-001: WCAG Compliance**
- System shall meet WCAG 2.1 Level AA standards
- Lighthouse accessibility score shall exceed 90

**NFR-A11Y-002: Keyboard Navigation**
- All interactive elements shall be keyboard accessible
- Focus indicators shall be clearly visible
- Tab order shall be logical and intuitive

**NFR-A11Y-003: Screen Reader Support**
- All content shall be screen reader accessible
- ARIA labels shall be provided for all interactive elements
- Status changes shall be announced to screen readers

**NFR-A11Y-004: Visual Accessibility**
- Color contrast ratio shall meet WCAG AA standards (4.5:1 for text)
- Interface shall be usable at 200% zoom
- Text shall be resizable without loss of functionality

#### 3.2.3 Security Requirements (NFR-SEC)

**NFR-SEC-001: Authentication**
- All API requests shall require authentication
- Tokens shall be stored securely (httpOnly cookies or secure storage)
- Failed login attempts shall be rate-limited

**NFR-SEC-002: Authorization**
- Users shall only access resources they have permission for
- Role-based access control shall be enforced
- Sensitive operations shall require confirmation

**NFR-SEC-003: Data Protection**
- Sensitive data shall not be logged
- XSS protection shall be implemented
- CSRF protection shall be enabled

**NFR-SEC-004: HTTPS**
- Production deployment shall use HTTPS only
- Mixed content shall be prevented

#### 3.2.4 Usability Requirements (NFR-USE)

**NFR-USE-001: Responsive Design**
- Interface shall work on screens from 320px to 1920px+
- Touch targets shall be minimum 44x44 pixels
- Mobile navigation shall be optimized for touch

**NFR-USE-002: Error Handling**
- Error messages shall be clear and actionable
- Network errors shall be handled gracefully
- Users shall be notified of background processes

**NFR-USE-003: Feedback**
- User actions shall provide immediate visual feedback
- Loading states shall be indicated clearly
- Success/error notifications shall be displayed

#### 3.2.5 Maintainability Requirements (NFR-MAINT)

**NFR-MAINT-001: Code Quality**
- Code coverage shall exceed 80%
- TypeScript shall be used for type safety
- ESLint rules shall be enforced

**NFR-MAINT-002: Documentation**
- All components shall have JSDoc comments
- API integration shall be documented
- Architecture decisions shall be recorded

**NFR-MAINT-003: Modularity**
- Code shall follow modular architecture pattern
- Feature modules shall be independent
- Shared code shall be reusable

### 3.3 Interface Requirements

#### 3.3.1 User Interface Requirements

**Main Navigation:**
- Sidebar navigation with module sections
- Breadcrumb navigation for context
- Search functionality in header
- User profile menu

**Dashboard Interface:**
- KPI cards at top
- Chart widgets in grid layout
- Date range filter
- Refresh button

**List Views:**
- Sortable table columns
- Pagination controls
- Search and filter options
- Bulk action support

**Form Interfaces:**
- Clear field labels
- Inline validation
- Error messages below fields
- Submit and cancel buttons

#### 3.3.2 API Interface Requirements

**Base URL:** Configurable via environment variable

**Authentication:**
```http
POST /api-token-auth/
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}

Response:
{
  "token": "string"
}
```

**Standard Headers:**
```http
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

**Pagination:**
```json
{
  "count": 100,
  "next": "http://api.example.com/resource/?page=2",
  "previous": null,
  "results": []
}
```

**Error Response:**
```json
{
  "error": "string",
  "message": "string",
  "details": {}
}
```

---

## 4. Appendices

### 4.1 Glossary

See section 1.3 for definitions and abbreviations.

### 4.2 Analysis Models

UML diagrams and additional analysis models are provided in separate documentation:

- Use Case Diagrams: `docs/diagrams/use-case-diagram.md`
- Class Diagrams: `docs/diagrams/class-diagram.md`
- Sequence Diagrams: `docs/diagrams/sequence-diagrams.md`
- Component Diagrams: `docs/diagrams/component-diagram.md`
- Deployment Diagrams: `docs/diagrams/deployment-diagram.md`

### 4.3 Change History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-20 | Development Team | Initial SRS document |

---

**Document Approval:**

This document requires approval from:
- [ ] Project Manager
- [ ] Lead Developer
- [ ] QA Lead
- [ ] Product Owner
