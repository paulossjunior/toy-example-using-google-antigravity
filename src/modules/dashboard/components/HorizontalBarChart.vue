<!-- Horizontal Bar Chart for Top 5 Questions -->
<template>
  <div class="horizontal-bar-chart">
    <div v-for="(item, index) in chartData" :key="index" class="bar-item">
      <div class="bar-label">{{ item.label }}</div>
      <div class="bar-container">
        <div 
          class="bar-fill" 
          :style="{ width: item.percentage + '%' }"
        ></div>
      </div>
      <div class="bar-value">{{ item.value }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface HorizontalBarChartProps {
  data: {
    labels: string[]
    values: number[]
  }
}

const props = defineProps<HorizontalBarChartProps>()

const chartData = computed(() => {
  const maxValue = Math.max(...props.data.values)
  
  return props.data.labels.map((label, index) => ({
    label,
    value: props.data.values[index],
    percentage: (props.data.values[index] / maxValue) * 100
  }))
})
</script>

<style scoped>
.horizontal-bar-chart {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.bar-item {
  display: grid;
  grid-template-columns: 150px 1fr 60px;
  align-items: center;
  gap: 1rem;
}

.bar-label {
  font-size: 0.875rem;
  color: #4a5568;
  text-align: right;
}

.bar-container {
  background: #e2e8f0;
  height: 32px;
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  background: #4C51BF;
  height: 100%;
  transition: width 0.3s ease;
}

.bar-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: #2d3748;
  text-align: center;
}

@media (max-width: 768px) {
  .bar-item {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .bar-label {
    text-align: left;
  }
}
</style>
