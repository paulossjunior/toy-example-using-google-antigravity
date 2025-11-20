import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ref } from 'vue'
import { useFocus } from '../useFocus'

describe('useFocus', () => {
    let container: HTMLDivElement

    beforeEach(() => {
        container = document.createElement('div')
        document.body.appendChild(container)
    })

    afterEach(() => {
        document.body.removeChild(container)
    })

    it('should focus an element', () => {
        const button = document.createElement('button')
        container.appendChild(button)

        const { setFocus } = useFocus()
        setFocus(button)

        expect(document.activeElement).toBe(button)
    })

    it('should restore focus to previous element', () => {
        const button1 = document.createElement('button')
        const button2 = document.createElement('button')
        container.appendChild(button1)
        container.appendChild(button2)

        button1.focus()
        expect(document.activeElement).toBe(button1)

        const { setFocus, restoreFocus } = useFocus()
        setFocus(button2)
        expect(document.activeElement).toBe(button2)

        restoreFocus()
        expect(document.activeElement).toBe(button1)
    })

    it('should track focus within a container', () => {
        const { isFocusWithin, trackFocusWithin } = useFocus()

        const input = document.createElement('input')
        container.appendChild(input)

        trackFocusWithin(container)

        expect(isFocusWithin.value).toBe(false)

        input.focus()
        expect(isFocusWithin.value).toBe(true)

        input.blur()
        expect(isFocusWithin.value).toBe(false)
    })

    it('should handle focus trap', () => {
        const { createFocusTrap, releaseFocusTrap } = useFocus()

        const button1 = document.createElement('button')
        const button2 = document.createElement('button')
        const button3 = document.createElement('button')

        container.appendChild(button1)
        container.appendChild(button2)
        container.appendChild(button3)

        createFocusTrap(container)

        button1.focus()

        // Simulate Tab key
        const tabEvent = new KeyboardEvent('keydown', { key: 'Tab' })
        container.dispatchEvent(tabEvent)

        // Focus should cycle within container
        expect(document.activeElement).toBe(button2)

        releaseFocusTrap()
    })

    it('should announce to screen readers', () => {
        const { announce } = useFocus()

        announce('Test announcement')

        const announcer = document.querySelector('[role="status"]')
        expect(announcer).toBeTruthy()
        expect(announcer?.textContent).toBe('Test announcement')
    })

    it('should handle keyboard navigation', () => {
        const { onArrowKey } = useFocus()

        const items = [
            document.createElement('button'),
            document.createElement('button'),
            document.createElement('button'),
        ]

        items.forEach(item => container.appendChild(item))

        const currentIndex = ref(0)

        onArrowKey('ArrowDown', items, currentIndex)
        expect(currentIndex.value).toBe(1)

        onArrowKey('ArrowDown', items, currentIndex)
        expect(currentIndex.value).toBe(2)

        onArrowKey('ArrowDown', items, currentIndex)
        expect(currentIndex.value).toBe(0) // Should wrap

        onArrowKey('ArrowUp', items, currentIndex)
        expect(currentIndex.value).toBe(2) // Should wrap backwards
    })
})
