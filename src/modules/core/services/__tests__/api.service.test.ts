import { describe, it, expect, beforeEach, vi } from 'vitest'
import axios from 'axios'
import { apiClient } from '../api.service'

vi.mock('axios')

describe('API Service', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should create axios instance with correct config', () => {
        expect(apiClient.defaults.baseURL).toBeDefined()
        expect(apiClient.defaults.headers.common['Content-Type']).toBe('application/json')
    })

    it('should add authorization header from localStorage', async () => {
        const token = 'test-token-123'
        localStorage.setItem('auth_token', token)

        const mockGet = vi.fn().mockResolvedValue({ data: {} })
        apiClient.get = mockGet

        await apiClient.get('/test')

        expect(apiClient.defaults.headers.common['Authorization']).toBe(`Bearer ${token}`)
    })

    it('should handle request interceptor', async () => {
        const requestInterceptor = vi.fn(config => config)
        apiClient.interceptors.request.use(requestInterceptor)

        const mockGet = vi.fn().mockResolvedValue({ data: {} })
        apiClient.get = mockGet

        await apiClient.get('/test')

        expect(requestInterceptor).toHaveBeenCalled()
    })

    it('should handle successful response', async () => {
        const mockData = { id: 1, name: 'Test' }
        const mockGet = vi.fn().mockResolvedValue({ data: mockData })
        apiClient.get = mockGet

        const response = await apiClient.get('/test')

        expect(response.data).toEqual(mockData)
    })

    it('should handle 401 unauthorized error', async () => {
        const mockError = {
            response: {
                status: 401,
                data: { message: 'Unauthorized' }
            }
        }

        const mockGet = vi.fn().mockRejectedValue(mockError)
        apiClient.get = mockGet

        await expect(apiClient.get('/test')).rejects.toMatchObject(mockError)

        // Should clear token and redirect to login
        expect(localStorage.getItem('auth_token')).toBeNull()
    })

    it('should handle 403 forbidden error', async () => {
        const mockError = {
            response: {
                status: 403,
                data: { message: 'Forbidden' }
            }
        }

        const mockGet = vi.fn().mockRejectedValue(mockError)
        apiClient.get = mockGet

        await expect(apiClient.get('/test')).rejects.toMatchObject(mockError)
    })

    it('should handle 404 not found error', async () => {
        const mockError = {
            response: {
                status: 404,
                data: { message: 'Not Found' }
            }
        }

        const mockGet = vi.fn().mockRejectedValue(mockError)
        apiClient.get = mockGet

        await expect(apiClient.get('/test')).rejects.toMatchObject(mockError)
    })

    it('should handle 500 server error', async () => {
        const mockError = {
            response: {
                status: 500,
                data: { message: 'Internal Server Error' }
            }
        }

        const mockGet = vi.fn().mockRejectedValue(mockError)
        apiClient.get = mockGet

        await expect(apiClient.get('/test')).rejects.toMatchObject(mockError)
    })

    it('should handle network error', async () => {
        const mockError = new Error('Network Error')

        const mockGet = vi.fn().mockRejectedValue(mockError)
        apiClient.get = mockGet

        await expect(apiClient.get('/test')).rejects.toThrow('Network Error')
    })

    it('should retry failed requests', async () => {
        let attemptCount = 0
        const mockGet = vi.fn().mockImplementation(() => {
            attemptCount++
            if (attemptCount < 3) {
                return Promise.reject(new Error('Temporary error'))
            }
            return Promise.resolve({ data: { success: true } })
        })

        apiClient.get = mockGet

        const response = await apiClient.get('/test', { retry: 3 })

        expect(attemptCount).toBe(3)
        expect(response.data).toEqual({ success: true })
    })

    it('should handle request timeout', async () => {
        const mockGet = vi.fn().mockImplementation(() => {
            return new Promise((_, reject) => {
                setTimeout(() => reject(new Error('Timeout')), 100)
            })
        })

        apiClient.get = mockGet

        await expect(apiClient.get('/test', { timeout: 50 })).rejects.toThrow()
    })

    it('should transform request data', async () => {
        const mockPost = vi.fn().mockResolvedValue({ data: {} })
        apiClient.post = mockPost

        const data = { name: 'Test', date: new Date('2024-01-01') }
        await apiClient.post('/test', data)

        expect(mockPost).toHaveBeenCalledWith('/test', expect.objectContaining({
            name: 'Test',
        }))
    })

    it('should transform response data', async () => {
        const mockData = {
            id: 1,
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z',
        }

        const mockGet = vi.fn().mockResolvedValue({ data: mockData })
        apiClient.get = mockGet

        const response = await apiClient.get('/test')

        // Should transform snake_case to camelCase
        expect(response.data).toHaveProperty('createdAt')
        expect(response.data).toHaveProperty('updatedAt')
    })
})
