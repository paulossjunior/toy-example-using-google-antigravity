<template>
  <div class="form-field">
    <label
      v-if="label"
      :for="inputId"
      class="field-label"
      :class="{ 'field-label--required': required }"
    >
      {{ label }}
      <span v-if="required" class="required-indicator" aria-label="required">*</span>
    </label>
    
    <div class="field-input">
      <slot :inputId="inputId" :hasError="hasError" />
    </div>
    
    <p
      v-if="hint && !hasError"
      :id="hintId"
      class="field-hint"
    >
      {{ hint }}
    </p>
    
    <p
      v-if="hasError"
      :id="errorId"
      class="field-error"
      role="alert"
    >
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  label?: string
  hint?: string
  error?: string
  required?: boolean
  modelValue?: any
}

const props = defineProps<Props>()

// Generate unique IDs for accessibility
const inputId = `field-${Math.random().toString(36).substr(2, 9)}`
const hintId = `${inputId}-hint`
const errorId = `${inputId}-error`

const hasError = computed(() => !!props.error)
</script>

<style scoped>
.form-field {
  margin-bottom: var(--spacing-lg);
}

.field-label {
  display: block;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
  font-size: var(--font-size-sm);
}

.field-label--required {
  /* Visual indicator for required fields */
}

.required-indicator {
  color: var(--color-danger);
  margin-left: var(--spacing-xs);
}

.field-input {
  position: relative;
}

.field-hint {
  margin-top: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}

.field-error {
  margin-top: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--color-danger);
  font-weight: 500;
}
</style>
