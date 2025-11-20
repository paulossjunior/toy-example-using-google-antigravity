import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import BaseInput from '../BaseInput.vue'

describe('BaseInput', () => {
    it('should render input with label', () => {
        render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: ''
            }
        })

        expect(screen.getByLabelText('Email')).toBeTruthy()
    })

    it('should update v-model on input', async () => {
        const { emitted } = render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: ''
            }
        })

        const input = screen.getByLabelText('Email')
        await fireEvent.update(input, 'test@example.com')

        expect(emitted()['update:modelValue'][0]).toEqual(['test@example.com'])
    })

    it('should show error message', () => {
        render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: '',
                error: 'Invalid email'
            }
        })

        expect(screen.getByText('Invalid email')).toBeTruthy()
    })

    it('should apply error class when error exists', () => {
        const { container } = render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: '',
                error: 'Invalid email'
            }
        })

        const input = container.querySelector('input')
        expect(input).toHaveClass('input-error')
    })

    it('should be disabled when disabled prop is true', () => {
        render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: '',
                disabled: true
            }
        })

        const input = screen.getByLabelText('Email')
        expect(input).toBeDisabled()
    })

    it('should show required indicator', () => {
        const { container } = render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: '',
                required: true
            }
        })

        expect(container.querySelector('.required-indicator')).toBeTruthy()
    })

    it('should have correct ARIA attributes', () => {
        render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: '',
                error: 'Invalid email',
                required: true
            }
        })

        const input = screen.getByLabelText('Email')
        expect(input).toHaveAttribute('aria-required', 'true')
        expect(input).toHaveAttribute('aria-invalid', 'true')
        expect(input).toHaveAttribute('aria-describedby')
    })

    it('should support different input types', () => {
        const { container } = render(BaseInput, {
            props: {
                label: 'Password',
                modelValue: '',
                type: 'password'
            }
        })

        const input = container.querySelector('input')
        expect(input).toHaveAttribute('type', 'password')
    })

    it('should show placeholder', () => {
        render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: '',
                placeholder: 'Enter your email'
            }
        })

        const input = screen.getByLabelText('Email')
        expect(input).toHaveAttribute('placeholder', 'Enter your email')
    })

    it('should validate on blur', async () => {
        const { emitted } = render(BaseInput, {
            props: {
                label: 'Email',
                modelValue: 'invalid-email'
            }
        })

        const input = screen.getByLabelText('Email')
        await fireEvent.blur(input)

        expect(emitted()).toHaveProperty('blur')
    })
})
