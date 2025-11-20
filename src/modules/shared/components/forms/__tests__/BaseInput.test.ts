import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/vue'
import BaseInput from '../BaseInput.vue'

describe('BaseInput', () => {
    it('should render input element', () => {
        const { container } = render(BaseInput, {
            props: {
                modelValue: ''
            }
        })

        expect(container.querySelector('input')).toBeTruthy()
    })

    it('should update v-model on input', async () => {
        const { emitted, container } = render(BaseInput, {
            props: {
                modelValue: ''
            }
        })

        const input = container.querySelector('input')!
        await fireEvent.update(input, 'test@example.com')

        expect(emitted()['update:modelValue'][0]).toEqual(['test@example.com'])
    })

    it('should apply error class when hasError is true', () => {
        const { container } = render(BaseInput, {
            props: {
                modelValue: '',
                hasError: true
            }
        })

        const input = container.querySelector('input')
        expect(input?.className).toContain('base-input--error')
    })

    it('should be disabled when disabled prop is true', () => {
        const { container } = render(BaseInput, {
            props: {
                modelValue: '',
                disabled: true
            }
        })

        const input = container.querySelector('input') as HTMLInputElement
        expect(input.disabled).toBe(true)
    })

    it('should have correct ARIA attributes', () => {
        const { container } = render(BaseInput, {
            props: {
                modelValue: '',
                hasError: true,
                required: true,
                ariaDescribedby: 'error-message'
            }
        })

        const input = container.querySelector('input')
        expect(input?.getAttribute('aria-required')).toBe('true')
        expect(input?.getAttribute('aria-invalid')).toBe('true')
        expect(input?.getAttribute('aria-describedby')).toBe('error-message')
    })

    it('should support different input types', () => {
        const { container } = render(BaseInput, {
            props: {
                modelValue: '',
                type: 'password'
            }
        })

        const input = container.querySelector('input')
        expect(input?.getAttribute('type')).toBe('password')
    })

    it('should show placeholder', () => {
        const { container } = render(BaseInput, {
            props: {
                modelValue: '',
                placeholder: 'Enter your email'
            }
        })

        const input = container.querySelector('input')
        expect(input?.getAttribute('placeholder')).toBe('Enter your email')
    })

    it('should emit blur event', async () => {
        const { emitted, container } = render(BaseInput, {
            props: {
                modelValue: 'test'
            }
        })

        const input = container.querySelector('input')!
        await fireEvent.blur(input)

        expect(emitted()).toHaveProperty('blur')
    })
})
