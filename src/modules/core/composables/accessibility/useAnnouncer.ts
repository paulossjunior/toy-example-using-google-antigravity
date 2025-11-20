import { ref } from 'vue'

type Priority = 'polite' | 'assertive'

/**
 * Composable for screen reader announcements
 * Design Pattern: Observer Pattern for accessibility notifications
 */
export function useAnnouncer() {
    const announcements = ref<Map<Priority, string>>(new Map())

    const announce = (message: string, priority: Priority = 'polite') => {
        announcements.value.set(priority, message)

        // Clear after announcement is read
        setTimeout(() => {
            announcements.value.delete(priority)
        }, 1000)
    }

    return {
        announcements,
        announce
    }
}
