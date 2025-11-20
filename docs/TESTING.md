# Testing Guide

## Overview

This project uses **Vitest** as the testing framework with **Vue Test Utils** and **Testing Library** for component testing.

## Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

## Test Structure

Tests are located next to the source files in `__tests__` directories:

```
src/modules/dashboard/
├── components/
│   ├── DashboardView.vue
│   └── __tests__/
│       └── DashboardView.test.ts
├── services/
│   ├── dashboard.service.ts
│   └── __tests__/
│       └── dashboard.service.test.ts
└── stores/
    ├── dashboard.store.ts
    └── __tests__/
        └── dashboard.store.test.ts
```

## Writing Tests

### Component Tests

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  it('should render button with text', () => {
    render(BaseButton, {
      slots: {
        default: 'Click me'
      }
    })
    
    expect(screen.getByRole('button')).toHaveTextContent('Click me')
  })

  it('should emit click event', async () => {
    const { emitted } = render(BaseButton, {
      slots: {
        default: 'Click me'
      }
    })
    
    const button = screen.getByRole('button')
    await fireEvent.click(button)
    
    expect(emitted()).toHaveProperty('click')
  })
})
```

### Service Tests

```typescript
import { describe, it, expect, vi } from 'vitest'
import { dashboardService } from '../dashboard.service'

vi.mock('@/modules/core/services/api.service')

describe('DashboardService', () => {
  it('should fetch dashboard data', async () => {
    const mockData = { kpis: [], charts: [] }
    vi.mocked(apiClient.get).mockResolvedValue({ data: mockData })
    
    const result = await dashboardService.getDashboard()
    
    expect(result).toEqual(mockData)
    expect(apiClient.get).toHaveBeenCalledWith('/dashboard')
  })
})
```

### Store Tests

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useDashboardStore } from '../dashboard.store'

describe('DashboardStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should fetch dashboard data', async () => {
    const store = useDashboardStore()
    
    await store.fetchDashboard()
    
    expect(store.loading).toBe(false)
    expect(store.data).toBeTruthy()
  })
})
```

## Test Utilities

Use the provided test utilities in `tests/utils/test-utils.ts`:

```typescript
import { renderWithProviders, mockData } from '@/tests/utils/test-utils'

// Render with Pinia and Router
const { getByText } = renderWithProviders(MyComponent)

// Use mock data
const user = mockData.user({ nome: 'Custom Name' })
```

## Coverage Goals

- **Lines:** > 80%
- **Functions:** > 80%
- **Branches:** > 80%
- **Statements:** > 80%

## Best Practices

1. **Test behavior, not implementation**
2. **Use descriptive test names**
3. **Follow AAA pattern** (Arrange, Act, Assert)
4. **Mock external dependencies**
5. **Test edge cases and error scenarios**
6. **Keep tests focused and isolated**
7. **Use accessibility queries** (getByRole, getByLabelText)

## Accessibility Testing

Always test accessibility:

```typescript
it('should be keyboard accessible', async () => {
  render(MyComponent)
  
  const button = screen.getByRole('button')
  
  // Test Tab navigation
  await fireEvent.keyDown(button, { key: 'Tab' })
  expect(button).toHaveFocus()
  
  // Test Enter key
  await fireEvent.keyDown(button, { key: 'Enter' })
  expect(emitted()).toHaveProperty('click')
})

it('should have proper ARIA attributes', () => {
  render(MyComponent)
  
  const button = screen.getByRole('button')
  expect(button).toHaveAttribute('aria-label')
})
```

## Continuous Integration

Tests run automatically on:
- Every commit
- Pull requests
- Before deployment

CI will fail if:
- Any test fails
- Coverage drops below 80%
