import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

class ApiService {
    private client: AxiosInstance

    constructor() {
        this.client = axios.create({
            baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        })

        this.setupInterceptors()
    }

    private setupInterceptors() {
        // Request interceptor
        this.client.interceptors.request.use(
            (config: any) => {
                // Add auth token if available
                const token = localStorage.getItem('auth_token')
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`
                }
                return config
            },
            (error: any) => Promise.reject(error)
        )

        // Response interceptor
        this.client.interceptors.response.use(
            (response: any) => response,
            (error: any) => {
                if (error.response?.status === 401) {
                    // Handle unauthorized
                    localStorage.removeItem('auth_token')
                    window.location.href = '/login'
                }
                return Promise.reject(error)
            }
        )
    }

    async get<T>(url: string, config?: AxiosRequestConfig) {
        return this.client.get<T>(url, config)
    }

    async post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        return this.client.post<T>(url, data, config)
    }

    async put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        return this.client.put<T>(url, data, config)
    }

    async delete<T>(url: string, config?: AxiosRequestConfig) {
        return this.client.delete<T>(url, config)
    }
}

export const apiClient = new ApiService()
