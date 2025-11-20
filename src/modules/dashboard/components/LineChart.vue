<!-- Line Chart for Frequency Over Time -->
<template>
  <div class="line-chart">
    <svg :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`">
      <!-- Grid lines -->
      <g class="grid">
        <line
          v-for="i in 5"
          :key="'h-' + i"
          :x1="padding"
          :y1="padding + ((height - 2 * padding) / 4) * (i - 1)"
          :x2="width - padding"
          :y2="padding + ((height - 2 * padding) / 4) * (i - 1)"
          stroke="#e2e8f0"
          stroke-width="1"
        />
      </g>
      
      <!-- Line path -->
      <path
        :d="linePath"
        fill="none"
        stroke="#4C51BF"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      
      <!-- Data points -->
      <circle
        v-for="(point, index) in points"
        :key="index"
        :cx="point.x"
        :cy="point.y"
        r="5"
        fill="#4C51BF"
      />
      
      <!-- X-axis labels -->
      <text
        v-for="(label, index) in data.labels"
        :key="'label-' + index"
        :x="padding + (chartWidth / (data.labels.length - 1)) * index"
        :y="height - padding + 20"
        text-anchor="middle"
        font-size="12"
        fill="#718096"
      >
        {{ label }}
      </text>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface LineChartProps {
  data: {
    labels: string[]
    values: number[]
  }
  width?: number
  height?: number
}

const props = withDefaults(defineProps<LineChartProps>(), {
  width: 600,
  height: 300
})

const padding = 40
const chartWidth = computed(() => props.width - 2 * padding)
const chartHeight = computed(() => props.height - 2 * padding)

const maxValue = computed(() => Math.max(...props.data.values))
const minValue = computed(() => Math.min(...props.data.values))

const points = computed(() => {
  return props.data.values.map((value, index) => {
    const x = padding + (chartWidth.value / (props.data.values.length - 1)) * index
    const y = padding + chartHeight.value - ((value - minValue.value) / (maxValue.value - minValue.value)) * chartHeight.value
    return { x, y }
  })
})

const linePath = computed(() => {
  if (points.value.length === 0) return ''
  
  const pathCommands = points.value.map((point, index) => {
    return index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`
  })
  
  return pathCommands.join(' ')
})
</script>

<style scoped>
.line-chart {
  width: 100%;
  overflow-x: auto;
}

svg {
  max-width: 100%;
  height: auto;
}
</style>
