<template>
  <input
    :id="id"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :aria-invalid="hasError"
    :aria-describedby="ariaDescribedby"
    :class="inputClasses"
    @input="handleInput"
    @blur="handleBlur"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  id?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  modelValue?: string | number
  placeholder?: string
  disabled?: boolean
  required?: boolean
  hasError?: boolean
  ariaDescribedby?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false,
  hasError: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}>()

const inputClasses = computed(() => [
  'base-input',
  {
    'base-input--error': props.hasError,
    'base-input--disabled': props.disabled
  }
])

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}
</script>

<style scoped>
.base-input {
  width: 100%;
  padding: var(--spacing-md);
  font-size: var(--font-size-base);
  font-family: inherit;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-background);
  color: var(--color-text);
  transition: all var(--transition-fast);
  min-height: 44px;
}

.base-input:focus {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  border-color: var(--color-primary);
}

.base-input--error {
  border-color: var(--color-danger);
}

.base-input--error:focus {
  outline-color: var(--color-danger);
}

.base-input:disabled,
.base-input--disabled {
  background: var(--color-surface);
  cursor: not-allowed;
  opacity: 0.6;
}

.base-input::placeholder {
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .base-input {
    min-height: 48px;
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
</style>
