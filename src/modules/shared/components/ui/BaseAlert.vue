<template>
  <div :class="alertClasses" role="alert">
    <span class="alert-icon" aria-hidden="true">{{ icon }}</span>
    <div class="alert-content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'info' | 'success' | 'warning' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info'
})

const alertClasses = computed(() => [
  'base-alert',
  `base-alert--${props.variant}`
])

const icon = computed(() => {
  const icons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    danger: '❌'
  }
  return icons[props.variant]
})
</script>

<style scoped>
.base-alert {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
  border-left: 4px solid;
}

.base-alert--info {
  background: #e3f2fd;
  border-color: var(--color-info);
  color: #01579b;
}

.base-alert--success {
  background: #e8f5e9;
  border-color: var(--color-success);
  color: #1b5e20;
}

.base-alert--warning {
  background: #fff3e0;
  border-color: var(--color-warning);
  color: #e65100;
}

.base-alert--danger {
  background: #ffebee;
  border-color: var(--color-danger);
  color: #b71c1c;
}

.alert-icon {
  font-size: var(--font-size-lg);
  flex-shrink: 0;
}

.alert-content {
  flex: 1;
}
</style>
