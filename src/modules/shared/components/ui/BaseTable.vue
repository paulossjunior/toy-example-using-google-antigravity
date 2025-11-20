<template>
  <div class="table-container" :class="{ 'loading': loading }">
    <table class="base-table" :aria-busy="loading">
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            :class="['table-header', `align-${column.align || 'left'}`]"
            scope="col"
          >
            {{ column.label }}
          </th>
          <th v-if="actions" class="table-header align-right" scope="col">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading && data.length === 0">
          <td :colspan="columnCount" class="empty-state">
            <BaseSpinner size="medium" />
          </td>
        </tr>
        <tr v-else-if="data.length === 0">
          <td :colspan="columnCount" class="empty-state">
            No data available
          </td>
        </tr>
        <tr v-for="(row, index) in data" :key="row.id || index" class="table-row">
          <td
            v-for="column in columns"
            :key="column.key"
            :class="['table-cell', `align-${column.align || 'left'}`]"
          >
            <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">
              {{ row[column.key] }}
            </slot>
          </td>
          <td v-if="actions" class="table-cell align-right">
            <slot name="actions" :row="row" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseSpinner from './BaseSpinner.vue'

export interface TableColumn {
  key: string
  label: string
  align?: 'left' | 'center' | 'right'
}

interface Props {
  columns: TableColumn[]
  data: any[]
  loading?: boolean
  actions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  actions: false
})

const columnCount = computed(() => {
  return props.columns.length + (props.actions ? 1 : 0)
})
</script>

<style scoped>
.table-container {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.base-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 600px; /* Force scroll on small screens */
}

.table-header {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-background);
  font-weight: 600;
  color: var(--color-text-light);
  text-transform: uppercase;
  font-size: var(--font-size-xs);
  letter-spacing: 0.5px;
  border-bottom: 1px solid var(--color-border);
}

.table-row {
  border-bottom: 1px solid var(--color-border);
  transition: background var(--transition-fast);
}

.table-row:last-child {
  border-bottom: none;
}

.table-row:hover {
  background: var(--color-background);
}

.table-cell {
  padding: var(--spacing-md) var(--spacing-lg);
  color: var(--color-text);
  font-size: var(--font-size-sm);
}

.align-left { text-align: left; }
.align-center { text-align: center; }
.align-right { text-align: right; }

.empty-state {
  padding: var(--spacing-xl);
  text-align: center;
  color: var(--color-text-light);
}

.loading .base-table {
  opacity: 0.7;
  pointer-events: none;
}
</style>
