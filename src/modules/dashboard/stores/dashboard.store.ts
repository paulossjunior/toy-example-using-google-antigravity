import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { dashboardService } from '../services/dashboard.service'
import type { DashboardData } from '../types/dashboard.types'

export const useDashboardStore = defineStore('dashboard', () => {
    // State
    const data = ref<DashboardData | null>(null)
    const loading = ref(false)
    const error = ref<Error | null>(null)

    // Getters
    const hasData = computed(() => data.value !== null)
    const kpis = computed(() => data.value?.kpis || [])
    const charts = computed(() => data.value?.charts || [])

    // Actions
    async function fetchDashboard() {
        loading.value = true
        error.value = null

        try {
            const startTime = performance.now()
            data.value = await dashboardService.getDashboard()
            const endTime = performance.now()

            console.log(`⚡ Dashboard loaded in ${(endTime - startTime).toFixed(2)}ms`)
        } catch (err) {
            error.value = err as Error
            throw err
        } finally {
            loading.value = false
        }
    }

    function reset() {
        data.value = null
        error.value = null
        loading.value = false
    }

    return {
        // State
        data,
        loading,
        error,
        // Getters
        hasData,
        kpis,
        charts,
        // Actions
        fetchDashboard,
        reset
    }
})
