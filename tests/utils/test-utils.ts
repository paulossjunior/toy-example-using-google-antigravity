import { render, RenderOptions } from '@testing-library/vue'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory, Router } from 'vue-router'
import type { Component } from 'vue'

/**
 * Custom render function that includes Pinia and Router
 */
export function renderWithProviders(
    component: Component,
    options: RenderOptions = {}
) {
    const pinia = createPinia()
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: '/', component: { template: '<div>Home</div>' } },
            { path: '/dashboard', component: { template: '<div>Dashboard</div>' } },
            { path: '/users', component: { template: '<div>Users</div>' } },
        ],
    })

    return render(component, {
        global: {
            plugins: [pinia, router],
            ...options.global,
        },
        ...options,
    })
}

/**
 * Mock data generators
 */
export const mockData = {
    user: (overrides = {}) => ({
        id: 1,
        nome: 'Test User',
        contato: 'test@example.com',
        papel: 'QUESTIONANTE',
        ...overrides,
    }),

    agente: (overrides = {}) => ({
        id: 1,
        nome: 'Agent Smith',
        contato: 'agent@example.com',
        papel: 'RESPONDENTE',
        ...overrides,
    }),

    conversa: (overrides = {}) => ({
        id: 1,
        session_id: 'test-session-123',
        iniciada_em: new Date().toISOString(),
        encerrada_em: null,
        ultima_mensagem_em: new Date().toISOString(),
        questionador: mockData.user(),
        respondente: mockData.agente(),
        ...overrides,
    }),

    mensagem: (overrides = {}) => ({
        id: 1,
        texto: 'Test message',
        payload: {},
        criada_em: new Date().toISOString(),
        conversa: mockData.conversa(),
        autor: mockData.user(),
        itensdeconhecimento: [],
        ...overrides,
    }),

    organizacao: (overrides = {}) => ({
        id: 1,
        nome: 'Test Organization',
        ...overrides,
    }),

    unidadeOrganizacional: (overrides = {}) => ({
        id: 1,
        nome: 'Test Unit',
        telefone: '123-456-7890',
        organizacao_responsavel: mockData.organizacao(),
        responsavel: mockData.user(),
        ...overrides,
    }),

    edital: (overrides = {}) => ({
        id: 1,
        nome: 'Test Edital',
        numero: '001/2024',
        status: 'ABERTO',
        tags: ['test', 'sample'],
        arquivo: null,
        metadata: {},
        setor_responsavel: mockData.unidadeOrganizacional(),
        ...overrides,
    }),

    itemConhecimento: (overrides = {}) => ({
        id: 1,
        nome: 'Test Knowledge Item',
        arquivo: null,
        metadata: {},
        setor_responsavel: mockData.unidadeOrganizacional(),
        ...overrides,
    }),

    dashboardData: (overrides = {}) => ({
        kpis: [
            {
                id: 'total-conversations',
                title: 'Total Conversations',
                value: 1234,
                trend: 'up' as const,
                change: 12.5,
            },
            {
                id: 'active-users',
                title: 'Active Users',
                value: 567,
                trend: 'up' as const,
                change: 8.3,
            },
            {
                id: 'avg-response-time',
                title: 'Avg Response Time',
                value: 45,
                trend: 'down' as const,
                change: -5.2,
            },
        ],
        charts: [
            {
                id: 'conversations-over-time',
                type: 'line',
                data: [10, 20, 30, 40, 50],
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            },
        ],
        lastUpdated: new Date().toISOString(),
        ...overrides,
    }),
}

/**
 * Wait for async updates
 */
export const waitForAsync = () => new Promise((resolve) => setTimeout(resolve, 0))

/**
 * Mock API response helper
 */
export const mockApiResponse = <T>(data: T, delay = 0) => {
    return new Promise<T>((resolve) => {
        setTimeout(() => resolve(data), delay)
    })
}

/**
 * Mock API error helper
 */
export const mockApiError = (message = 'API Error', status = 500, delay = 0) => {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject({
                response: {
                    status,
                    data: { message },
                },
            })
        }, delay)
    })
}

/**
 * Create mock router for testing
 */
export const createMockRouter = (currentRoute = '/'): Router => {
    return createRouter({
        history: createMemoryHistory(currentRoute),
        routes: [
            { path: '/', name: 'home', component: { template: '<div>Home</div>' } },
            { path: '/dashboard', name: 'dashboard', component: { template: '<div>Dashboard</div>' } },
            { path: '/users', name: 'users', component: { template: '<div>Users</div>' } },
            { path: '/users/:id', name: 'user-detail', component: { template: '<div>User Detail</div>' } },
        ],
    })
}

/**
 * Assert accessibility
 */
export const assertAccessibility = (element: HTMLElement) => {
    // Check for ARIA attributes
    const hasAriaLabel = element.hasAttribute('aria-label') || element.hasAttribute('aria-labelledby')
    const hasRole = element.hasAttribute('role')

    return {
        hasAriaLabel,
        hasRole,
        isAccessible: hasAriaLabel || hasRole || element.tagName === 'BUTTON' || element.tagName === 'A',
    }
}
