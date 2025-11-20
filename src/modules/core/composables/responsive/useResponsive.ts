import { ref, computed, onMounted, onUnmounted } from 'vue'

export function useResponsive() {
    const windowWidth = ref(window.innerWidth)
    const windowHeight = ref(window.innerHeight)

    const breakpoints = {
        xs: 0,
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
        '2xl': 1536
    }

    const isMobile = computed(() => windowWidth.value < breakpoints.md)
    const isTablet = computed(() =>
        windowWidth.value >= breakpoints.md && windowWidth.value < breakpoints.lg
    )
    const isDesktop = computed(() => windowWidth.value >= breakpoints.lg)

    const currentBreakpoint = computed(() => {
        const width = windowWidth.value
        if (width < breakpoints.sm) return 'xs'
        if (width < breakpoints.md) return 'sm'
        if (width < breakpoints.lg) return 'md'
        if (width < breakpoints.xl) return 'lg'
        if (width < breakpoints['2xl']) return 'xl'
        return '2xl'
    })

    const handleResize = () => {
        windowWidth.value = window.innerWidth
        windowHeight.value = window.innerHeight
    }

    onMounted(() => {
        window.addEventListener('resize', handleResize)
    })

    onUnmounted(() => {
        window.removeEventListener('resize', handleResize)
    })

    return {
        windowWidth: computed(() => windowWidth.value),
        windowHeight: computed(() => windowHeight.value),
        isMobile,
        isTablet,
        isDesktop,
        currentBreakpoint
    }
}
