<!-- Gauge Chart for Response Time -->
<template>
  <div class="gauge-chart">
    <svg :width="size" :height="size * 0.6" :viewBox="`0 0 ${size} ${size * 0.6}`">
      <!-- Background arc -->
      <path
        :d="backgroundArc"
        fill="none"
        stroke="#e2e8f0"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
      />
      
      <!-- Value arc -->
      <path
        :d="valueArc"
        fill="none"
        :stroke="gaugeColor"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
      />
      
      <!-- Center text -->
      <text
        :x="size / 2"
        :y="size * 0.45"
        text-anchor="middle"
        font-size="36"
        font-weight="bold"
        :fill="gaugeColor"
      >
        {{ label }}
      </text>
      
      <text
        :x="size / 2"
        :y="size * 0.55"
        text-anchor="middle"
        font-size="14"
        fill="#718096"
      >
        Avg Response Time
      </text>
    </svg>
    
    <div class="gauge-labels">
      <span class="gauge-min">0mins</span>
      <span class="gauge-max">{{ max }}mins</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface GaugeChartProps {
  value: number
  max: number
  label: string
  size?: number
}

const props = withDefaults(defineProps<GaugeChartProps>(), {
  size: 300
})

const strokeWidth = 20
const radius = computed(() => (props.size / 2) - strokeWidth)

const percentage = computed(() => (props.value / props.max) * 100)

const gaugeColor = computed(() => {
  if (percentage.value < 33) return '#48bb78'
  if (percentage.value < 66) return '#ecc94b'
  return '#f56565'
})

const backgroundArc = computed(() => {
  return describeArc(props.size / 2, props.size * 0.5, radius.value, -120, 120)
})

const valueArc = computed(() => {
  const angle = -120 + (240 * (props.value / props.max))
  return describeArc(props.size / 2, props.size * 0.5, radius.value, -120, angle)
})

function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, endAngle)
  const end = polarToCartesian(x, y, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  
  return [
    'M', start.x, start.y,
    'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y
  ].join(' ')
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees) * Math.PI / 180.0
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  }
}
</script>

<style scoped>
.gauge-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.gauge-labels {
  display: flex;
  justify-content: space-between;
  width: 80%;
  font-size: 0.875rem;
  color: #718096;
}
</style>
