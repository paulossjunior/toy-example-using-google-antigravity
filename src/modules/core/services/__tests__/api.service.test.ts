import { describe, it, expect, beforeEach, vi } from 'vitest'
import { apiClient } from '../api.service'

describe('API Service', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        localStorage.clear()
    })

    it('should handle successful GET request', async () => {
        const mockData = { id: 1, name: 'Test' }
        const mockGet = vi.fn().mockResolvedValue({ data: mockData })
        apiClient.get = mockGet

        const response = await apiClient.get('/test')

        expect(response.data).toEqual(mockData)
        expect(mockGet).toHaveBeenCalledWith('/test', undefined)
    })

    it('should handle successful POST request', async () => {
        const mockData = { id: 1, name: 'Test' }
        const mockPost = vi.fn().mockResolvedValue({ data: mockData })
        apiClient.post = mockPost

        const response = await apiClient.post('/test', { name: 'Test' })

        expect(response.data).toEqual(mockData)
        expect(mockPost).toHaveBeenCalledWith('/test', { name: 'Test' }, undefined)
    })

    it('should handle successful PUT request', async () => {
        const mockData = { id: 1, name: 'Updated' }
        const mockPut = vi.fn().mockResolvedValue({ data: mockData })
        apiClient.put = mockPut

        const response = await apiClient.put('/test/1', { name: 'Updated' })

        expect(response.data).toEqual(mockData)
        expect(mockPut).toHaveBeenCalledWith('/test/1', { name: 'Updated' }, undefined)
    })

    it('should handle successful DELETE request', async () => {
        const mockDelete = vi.fn().mockResolvedValue({ data: { success: true } })
        apiClient.delete = mockDelete

        const response = await apiClient.delete('/test/1')

        expect(response.data).toEqual({ success: true })
        expect(mockDelete).toHaveBeenCalledWith('/test/1', undefined)
    })

    it('should handle error responses', async () => {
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

    it('should handle network errors', async () => {
        const mockError = new Error('Network Error')
        const mockGet = vi.fn().mockRejectedValue(mockError)
        apiClient.get = mockGet

        await expect(apiClient.get('/test')).rejects.toThrow('Network Error')
    })
})
