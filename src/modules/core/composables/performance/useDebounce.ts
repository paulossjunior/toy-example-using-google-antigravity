import { ref } from 'vue'

/**
 * Composable for debouncing function calls
 * Design Pattern: Decorator Pattern
 */
export function useDebounce() {
    const timeoutId = ref<number | null>(null)

    function debounce<T extends (...args: any[]) => any>(
        fn: T,
        delay: number = 300
    ): (...args: Parameters<T>) => void {
        return (...args: Parameters<T>) => {
            if (timeoutId.value !== null) {
                clearTimeout(timeoutId.value)
            }

            timeoutId.value = window.setTimeout(() => {
                fn(...args)
                timeoutId.value = null
            }, delay)
        }
    }

    function cancel() {
        if (timeoutId.value !== null) {
            clearTimeout(timeoutId.value)
            timeoutId.value = null
        }
    }

    return {
        debounce,
        cancel
    }
}
