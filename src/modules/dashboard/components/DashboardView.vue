<!-- Performance Dashboard View - Based on Mockup Design -->
<template>
  <AppLayout>
    <div class="performance-dashboard">
      <!-- Header with Filters -->
      <header class="dashboard-header">
        <div class="header-content">
          <h1 class="dashboard-title">
            <span class="icon">📊</span>
            Dashboard de Atualização de Performance da Edite
          </h1>
          <div class="last-updated">
            Edital Last Updated on: {{ formattedLastUpdate }}
          </div>
        </div>

        <div class="filters">
          <div class="filter-group">
            <label>Data de Início</label>
            <input 
              type="date" 
              v-model="filters.startDate"
              @change="applyFilters"
              class="date-input"
            />
          </div>

          <div class="filter-group">
            <label>Data de Término</label>
            <input 
              type="date" 
              v-model="filters.endDate"
              @change="applyFilters"
              class="date-input"
            />
          </div>

          <div class="filter-group">
            <label>Editais</label>
            <select v-model="filters.edital" @change="applyFilters" class="edital-select">
              <option value="all">All</option>
              <option value="001/2024">001/2024</option>
              <option value="002/2024">002/2024</option>
            </select>
          </div>
        </div>
      </header>

      <!-- KPI Cards -->
      <div class="kpi-section">
        <div class="kpi-card">
          <div class="kpi-label">Total de Interações Realizadas</div>
          <div class="kpi-value">{{ formatNumber(kpis.totalInteractions) }}</div>
          <div class="kpi-change positive">
            <span class="arrow">▲</span>
            <span>{{ kpis.interactionsChange }}%</span>
            <span class="comparison">Em período anterior 22.1K ( +14% )</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-label">Unanswered Questions (%)</div>
          <div class="kpi-value">{{ kpis.unansweredQuestions }}</div>
          <div class="kpi-change positive">
            <span class="arrow">▲</span>
            <span>{{ kpis.unansweredChange }}%</span>
            <span class="comparison">Em período anterior 7.2 ( -81% )</span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-label">Tempo Médio de Resposta(minutos)</div>
          <div class="kpi-value">{{ kpis.avgResponseTime }}</div>
          <div class="kpi-change positive">
            <span class="arrow">▲</span>
            <span>{{ kpis.responseTimeChange }}%</span>
            <span class="comparison">Em período anterior 2.7 ( -8% )</span>
          </div>
        </div>
      </div>

      <!-- Charts Grid -->
      <div class="charts-grid">
        <!-- Volume de Perguntas por Edital -->
        <div class="chart-card">
          <h3 class="chart-title">Volume de Perguntas por Edital</h3>
          <DonutChart :data="volumeByEditalData" />
        </div>

        <!-- Top 5 Perguntas Mais Feitas -->
        <div class="chart-card wide">
          <h3 class="chart-title">Top 5 Perguntas Mais Feitas</h3>
          <HorizontalBarChart :data="topQuestionsData" />
        </div>

        <!-- Frequência das Perguntas pelo Tempo -->
        <div class="chart-card">
          <h3 class="chart-title">Frequência das Perguntas pelo Tempo</h3>
          <LineChart :data="frequencyOverTimeData" />
        </div>

        <!-- Tempo de Resposta -->
        <div class="chart-card">
          <h3 class="chart-title">Tempo de Resposta das Perguntas Mais Feitas</h3>
          <GaugeChart :value="avgResponseTimeGauge" :max="100" label="65mins" />
        </div>

        <!-- Distribuição Durante o Dia -->
        <div class="chart-card full-width">
          <h3 class="chart-title">Distribuição de Perguntas Durante o Dia</h3>
          <HeatmapTable :data="distributionByHourData" />
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AppLayout from '@/modules/core/components/AppLayout.vue'
import DonutChart from './DonutChart.vue'
import HorizontalBarChart from './HorizontalBarChart.vue'
import LineChart from './LineChart.vue'
import GaugeChart from './GaugeChart.vue'
import HeatmapTable from './HeatmapTable.vue'

// Filters
const filters = ref({
  startDate: '2024-07-01',
  endDate: '2024-12-31',
  edital: 'all'
})

// KPIs
const kpis = ref({
  totalInteractions: 25200,
  interactionsChange: 14,
  unansweredQuestions: 8.5,
  unansweredChange: 81,
  avgResponseTime: 2.3,
  responseTimeChange: 8
})

// Last update
const lastUpdate = ref(new Date('2025-01-01'))

const formattedLastUpdate = computed(() => {
  return lastUpdate.value.toLocaleDateString('pt-BR')
})

// Chart Data
const volumeByEditalData = ref({
  labels: ['Inquérito 1500 (30%)', 'Customer Support 1260 (25%)', 'Billing 1008 (20%)', 'Sales 1008 (20%)', 'Technical Support 252 (5%)'],
  values: [1500, 1260, 1008, 1008, 252],
  colors: ['#4C51BF', '#667EEA', '#7C3AED', '#9F7AEA', '#B794F4']
})

const topQuestionsData = ref({
  labels: ['Account Status', 'Billing Inquiry', 'Product Features', 'Technical Support', 'Return Policy'],
  values: [2.5, 2.3, 2.0, 1.8, 1.5]
})

const frequencyOverTimeData = ref({
  labels: ['Jul 2024', 'Aug 2024', 'Sep 2024', 'Oct 2024', 'Nov 2024', 'Dec 2024'],
  values: [3, 3.5, 4.5, 4.8, 4.2, 4]
})

const avgResponseTimeGauge = ref(65)

const distributionByHourData = ref([
  { time: '2024-12-01 00:00:00', customerSupport: 18, technicalSupport: 22, sales: 18, billing: 12, productInquiries: 9 },
  { time: '2024-12-01 01:00:00', customerSupport: 9, technicalSupport: 14, sales: 11, billing: 7, productInquiries: 5 },
  { time: '2024-12-01 02:00:00', customerSupport: 6, technicalSupport: 8, sales: 8, billing: 4, productInquiries: 3 },
  { time: '2024-12-01 03:00:00', customerSupport: 10, technicalSupport: 12, sales: 10, billing: 10, productInquiries: 10 },
  { time: '2024-12-01 04:00:00', customerSupport: 12, technicalSupport: 16, sales: 15, billing: 14, productInquiries: 13 },
  { time: '2024-12-01 05:00:00', customerSupport: 22, technicalSupport: 31, sales: 25, billing: 21, productInquiries: 17 },
  { time: '2024-12-01 06:00:00', customerSupport: 36, technicalSupport: 42, sales: 39, billing: 33, productInquiries: 28 },
  { time: '2024-12-01 07:00:00', customerSupport: 22, technicalSupport: 18, sales: 25, billing: 19, productInquiries: 26 }
])

// Methods
const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

const applyFilters = () => {
  console.log('Applying filters:', filters.value)
  // TODO: Fetch data based on filters
}
</script>

<style scoped>
.performance-dashboard {
  padding: 2rem;
  background: #f7fafc;
  min-height: 100vh;
}

.dashboard-header {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.dashboard-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
}

.last-updated {
  background: #4C51BF;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.875rem;
}

.filters {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #4a5568;
}

.date-input,
.edital-select {
  padding: 0.5rem;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 0.875rem;
  min-width: 150px;
}

.kpi-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.kpi-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.kpi-label {
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.5rem;
}

.kpi-value {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.kpi-change {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  flex-wrap: wrap;
}

.kpi-change.positive {
  color: #48bb78;
}

.kpi-change .arrow {
  font-size: 0.75rem;
}

.kpi-change .comparison {
  color: #a0aec0;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.chart-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.chart-card.wide {
  grid-column: span 2;
}

.chart-card.full-width {
  grid-column: span 2;
}

.chart-title {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 1rem 0;
}

@media (max-width: 1024px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }

  .chart-card.wide,
  .chart-card.full-width {
    grid-column: span 1;
  }
}

@media (max-width: 768px) {
  .performance-dashboard {
    padding: 1rem;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .kpi-section {
    grid-template-columns: 1fr;
  }
}
</style>
