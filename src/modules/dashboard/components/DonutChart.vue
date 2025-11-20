<!-- Donut Chart Component for Volume de Perguntas por Edital -->
<template>
  <div class="donut-chart">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <g :transform="`translate(${size / 2}, ${size / 2})`">
        <path
          v-for="(segment, index) in segments"
          :key="index"
          :d="segment.path"
          :fill="colors[index]"
          :stroke="'white'"
          :stroke-width="2"
        />
      </g>
    </svg>
    
    <div class="legend">
      <div v-for="(label, index) in data.labels" :key="index" class="legend-item">
        <span class="legend-color" :style="{ backgroundColor: colors[index] }"></span>
        <span class="legend-label">{{ label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface DonutChartProps {
  data: {
    labels: string[]
    values: number[]
    colors?: string[]
  }
  size?: number
}

const props = withDefaults(defineProps<DonutChartProps>(), {
  size: 200
})

const colors = computed(() => props.data.colors || [
  '#4C51BF',
  '#667EEA',
  '#7C3AED',
  '#9F7AEA',
  '#B794F4'
])

const segments = computed(() => {
  const total = props.data.values.reduce((sum, val) => sum + val, 0)
  let currentAngle = -90 // Start from top
  
  return props.data.values.map((value) => {
    const percentage = value / total
    const angle = percentage * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    
    currentAngle = endAngle
    
    return {
      path: describeArc(0, 0, props.size / 2 - 20, props.size / 4, startAngle, endAngle),
      percentage: (percentage * 100).toFixed(0) + '%'
    }
  })
})

function describeArc(x: number, y: number, radius: number, innerRadius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, endAngle)
  const end = polarToCartesian(x, y, radius, startAngle)
  const innerStart = polarToCartesian(x, y, innerRadius, endAngle)
  const innerEnd = polarToCartesian(x, y, innerRadius, startAngle)
  
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  
  return [
    'M', start.x, start.y,
    'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    'L', innerEnd.x, innerEnd.y,
    'A', innerRadius, innerRadius, 0, largeArcFlag, 1, innerStart.x, innerStart.y,
    'Z'
  ].join(' ')
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  }
}
</script>

<style scoped>
.donut-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.legend {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 2px;
}

.legend-label {
  color: #4a5568;
}
</style>
