<!-- Heatmap Table for Distribution During the Day -->
<template>
  <div class="heatmap-table">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Time</th>
            <th v-for="category in categories" :key="category">{{ category }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in data" :key="index">
            <td class="time-cell">{{ formatTime(row.time) }}</td>
            <td 
              v-for="category in categoryKeys" 
              :key="category"
              :class="['heat-cell', getHeatClass(row[category] as number)]"
            >
              {{ row[category] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface HeatmapRow {
  time: string
  [key: string]: string | number
}

interface HeatmapTableProps {
  data: HeatmapRow[]
}

const props = defineProps<HeatmapTableProps>()

const categories = ['Customer Support', 'Technical Support', 'Sales', 'Billing', 'Product Inquiries']
const categoryKeys = ['customerSupport', 'technicalSupport', 'sales', 'billing', 'productInquiries']

const maxValue = computed(() => {
  let max = 0
  props.data.forEach(row => {
    categoryKeys.forEach(key => {
      const value = row[key] as number
      if (value > max) max = value
    })
  })
  return max
})

const formatTime = (timeString: string) => {
  const date = new Date(timeString)
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

const getHeatClass = (value: number) => {
  const percentage = (value / maxValue.value) * 100
  
  if (percentage < 20) return 'heat-very-low'
  if (percentage < 40) return 'heat-low'
  if (percentage < 60) return 'heat-medium'
  if (percentage < 80) return 'heat-high'
  return 'heat-very-high'
}
</script>

<style scoped>
.heatmap-table {
  width: 100%;
  overflow-x: auto;
}

.table-wrapper {
  min-width: 600px;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

th {
  background: #f7fafc;
  padding: 0.75rem;
  text-align: left;
  font-weight: 600;
  color: #2d3748;
  border-bottom: 2px solid #e2e8f0;
}

td {
  padding: 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

.time-cell {
  font-weight: 500;
  color: #4a5568;
  white-space: nowrap;
}

.heat-cell {
  text-align: center;
  font-weight: 600;
  transition: all 0.2s;
}

.heat-very-low {
  background: #f0f4ff;
  color: #4a5568;
}

.heat-low {
  background: #c3dafe;
  color: #2d3748;
}

.heat-medium {
  background: #7c3aed;
  color: white;
}

.heat-high {
  background: #5b21b6;
  color: white;
}

.heat-very-high {
  background: #4c1d95;
  color: white;
}

.heat-cell:hover {
  transform: scale(1.05);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
