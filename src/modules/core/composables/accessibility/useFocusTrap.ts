import { Ref } from 'vue'

/**
 * Composable for focus trap in modals
 * Design Pattern: Command Pattern for focus management
 */
export function useFocusTrap(containerRef: Ref<HTMLElement | null>) {
    let previousActiveElement: HTMLElement | null = null

    const focusableSelector = [
        'a[href]',
        'button:not([disabled])',
        'textarea:not([disabled])',
        'input:not([disabled])',
        'select:not([disabled])',
        '[tabindex]:not([tabindex="-1"])'
    ].join(', ')

    const getFocusableElements = (): HTMLElement[] => {
        if (!containerRef.value) return []
        return Array.from(
            containerRef.value.querySelectorAll(focusableSelector)
        ) as HTMLElement[]
    }

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'Tab') return

        const focusableElements = getFocusableElements()
        if (focusableElements.length === 0) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault()
            lastElement.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault()
            firstElement.focus()
        }
    }

    const activate = () => {
        previousActiveElement = document.activeElement as HTMLElement

        const focusableElements = getFocusableElements()
        if (focusableElements.length > 0) {
            focusableElements[0].focus()
        }

        document.addEventListener('keydown', handleKeyDown)
    }

    const deactivate = () => {
        document.removeEventListener('keydown', handleKeyDown)

        if (previousActiveElement) {
            previousActiveElement.focus()
        }
    }

    return {
        activate,
        deactivate
    }
}
