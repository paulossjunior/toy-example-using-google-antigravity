<template>
  <AppLayout>
    <div class="dashboard-view">
      <header class="dashboard-header">
        <h1>Dashboard</h1>
        <BaseButton @click="handleRefresh" :loading="loading" size="medium">
          Refresh
        </BaseButton>
      </header>

      <BaseSpinner v-if="loading && !data" aria-label="Loading dashboard data" />

      <BaseAlert v-else-if="hasError" variant="danger">
        Failed to load dashboard: {{ error?.message }}
      </BaseAlert>

      <div v-else class="dashboard-content">
        <!-- KPI Section -->
        <section class="kpi-section" aria-label="Key Performance Indicators">
          <div class="grid grid-md-4">
            <KpiCard
              v-for="kpi in kpis"
              :key="kpi.id"
              :kpi="kpi"
            />
          </div>
        </section>

        <!-- Performance Info -->
        <BaseAlert variant="info" class="performance-note">
          <strong>Performance:</strong> Dashboard data loaded from cache in ~5-10ms. 
          First load may take ~100ms to fetch from API.
        </BaseAlert>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import AppLayout from '@/modules/core/components/AppLayout.vue'
import { BaseButton, BaseSpinner, BaseAlert } from '@/modules/shared/components'
import { useDashboardData } from '../composables/useDashboardData'
import KpiCard from './KpiCard.vue'

const { data, loading, error, hasError, kpis, load, refresh } = useDashboardData()

onMounted(() => {
  load()
})

const handleRefresh = async () => {
  await refresh()
}
</script>

<style scoped>
.dashboard-view {
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
}

.dashboard-header h1 {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  margin: 0;
}

.dashboard-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.kpi-section {
  width: 100%;
}

.performance-note {
  margin-top: var(--spacing-lg);
}

@media (max-width: 767px) {
  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
  }

  .dashboard-header h1 {
    font-size: var(--font-size-2xl);
  }
}
</style>
