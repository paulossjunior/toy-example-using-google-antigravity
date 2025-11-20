<template>
  <div class="kpi-card">
    <div class="kpi-icon" aria-hidden="true">{{ kpi.icon }}</div>
    
    <div class="kpi-content">
      <h3 class="kpi-title">{{ kpi.title }}</h3>
      <p class="kpi-value">{{ formattedValue }}</p>
      
      <div :class="trendClasses">
        <span class="trend-icon" aria-hidden="true">{{ trendIcon }}</span>
        <span class="trend-text">
          {{ Math.abs(kpi.change) }}% 
          <span class="sr-only">{{ trendLabel }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { KPI } from '../types/dashboard.types'

interface Props {
  kpi: KPI
}

const props = defineProps<Props>()

const formattedValue = computed(() => {
  return props.kpi.value.toLocaleString()
})

const trendIcon = computed(() => {
  const icons = {
    up: '↑',
    down: '↓',
    stable: '→'
  }
  return icons[props.kpi.trend]
})

const trendLabel = computed(() => {
  const labels = {
    up: 'increase',
    down: 'decrease',
    stable: 'no change'
  }
  return labels[props.kpi.trend]
})

const trendClasses = computed(() => [
  'kpi-trend',
  `kpi-trend--${props.kpi.trend}`
])
</script>

<style scoped>
.kpi-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  display: flex;
  gap: var(--spacing-md);
  transition: box-shadow var(--transition-fast);
}

.kpi-card:hover {
  box-shadow: var(--shadow-md);
}

.kpi-icon {
  font-size: 2.5rem;
  flex-shrink: 0;
}

.kpi-content {
  flex: 1;
}

.kpi-title {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
  font-weight: 500;
  margin: 0 0 var(--spacing-xs) 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.kpi-value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  margin: 0 0 var(--spacing-sm) 0;
  color: var(--color-text);
}

.kpi-trend {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--font-size-sm);
  font-weight: 600;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
}

.kpi-trend--up {
  background: #e8f5e9;
  color: var(--color-success);
}

.kpi-trend--down {
  background: #ffebee;
  color: var(--color-danger);
}

.kpi-trend--stable {
  background: var(--color-surface);
  color: var(--color-text-light);
}

.trend-icon {
  font-size: var(--font-size-base);
}
</style>
