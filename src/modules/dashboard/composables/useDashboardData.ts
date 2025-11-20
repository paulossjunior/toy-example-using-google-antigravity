import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useDashboardStore } from '../stores/dashboard.store'

export function useDashboardData() {
    const store = useDashboardStore()
    const { data, loading, error, kpis, charts } = storeToRefs(store)

    const hasError = computed(() => error.value !== null)

    return {
        // State
        data,
        loading,
        error,
        hasError,
        // Computed
        kpis,
        charts,
        // Methods
        load: store.fetchDashboard,
        refresh: () => {
            store.reset()
            return store.fetchDashboard()
        }
    }
}
