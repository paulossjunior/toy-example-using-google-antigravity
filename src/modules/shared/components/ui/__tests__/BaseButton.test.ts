import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
    it('should render button with text', () => {
        render(BaseButton, {
            slots: {
                default: 'Click me'
            }
        })

        const button = screen.getByRole('button')
        expect(button.textContent).toContain('Click me')
    })

    it('should emit click event', async () => {
        const { emitted } = render(BaseButton, {
            slots: {
                default: 'Click me'
            }
        })

        const button = screen.getByRole('button')
        await fireEvent.click(button)

        expect(emitted()).toHaveProperty('click')
    })

    it('should be disabled when disabled prop is true', () => {
        render(BaseButton, {
            props: {
                disabled: true
            },
            slots: {
                default: 'Click me'
            }
        })

        const button = screen.getByRole('button') as HTMLButtonElement
        expect(button.disabled).toBe(true)
    })

    it('should not emit click when disabled', async () => {
        const { emitted } = render(BaseButton, {
            props: {
                disabled: true
            },
            slots: {
                default: 'Click me'
            }
        })

        const button = screen.getByRole('button')
        await fireEvent.click(button)

        expect(emitted()).not.toHaveProperty('click')
    })

    it('should apply variant classes', () => {
        const { container } = render(BaseButton, {
            props: {
                variant: 'primary'
            },
            slots: {
                default: 'Click me'
            }
        })

        const button = container.querySelector('button')
        expect(button?.className).toContain('btn-primary')
    })

    it('should apply size classes', () => {
        const { container } = render(BaseButton, {
            props: {
                size: 'large'
            },
            slots: {
                default: 'Click me'
            }
        })

        const button = container.querySelector('button')
        expect(button?.className).toContain('btn-large')
    })

    it('should show loading state', () => {
        render(BaseButton, {
            props: {
                loading: true
            },
            slots: {
                default: 'Click me'
            }
        })

        const button = screen.getByRole('button') as HTMLButtonElement
        expect(button.disabled).toBe(true)
        expect(button.getAttribute('aria-busy')).toBe('true')
    })

    it('should have correct ARIA attributes', () => {
        render(BaseButton, {
            props: {
                ariaLabel: 'Submit form'
            },
            slots: {
                default: 'Submit'
            }
        })

        const button = screen.getByRole('button')
        expect(button.getAttribute('aria-label')).toBe('Submit form')
    })

    it('should support keyboard navigation', async () => {
        const { emitted } = render(BaseButton, {
            slots: {
                default: 'Click me'
            }
        })

        const button = screen.getByRole('button')

        // Simulate Enter key
        await fireEvent.keyDown(button, { key: 'Enter' })
        expect(emitted()).toHaveProperty('click')

        // Simulate Space key
        await fireEvent.keyDown(button, { key: ' ' })
        expect(emitted().click).toHaveLength(2)
    })

    it('should render icon slot', () => {
        const { container } = render(BaseButton, {
            slots: {
                default: 'Click me',
                icon: '<svg data-testid="icon"></svg>'
            }
        })

        expect(container.querySelector('[data-testid="icon"]')).toBeTruthy()
    })
})
