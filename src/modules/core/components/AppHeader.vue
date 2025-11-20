<template>
  <header class="app-header">
    <div class="header-content">
      <div class="header-left">
        <button
          v-if="isMobile"
          class="mobile-menu-btn"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="toggleMobileMenu"
        >
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
        </button>
        
        <h1 class="app-title">
          <RouterLink to="/">Edite Dashboard</RouterLink>
        </h1>
      </div>
      
      <nav class="header-nav" aria-label="User navigation">
        <button class="user-menu-btn" aria-label="User menu">
          <span class="user-icon">👤</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useResponsive } from '../composables/responsive/useResponsive'

const { isMobile } = useResponsive()
const mobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}
</script>

<style scoped>
.app-header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-lg);
  max-width: 1400px;
  margin: 0 auto;
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.mobile-menu-btn {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: var(--spacing-sm);
  background: transparent;
  border: none;
  cursor: pointer;
  min-width: 44px;
  min-height: 44px;
  justify-content: center;
  align-items: center;
}

.hamburger-line {
  width: 24px;
  height: 2px;
  background: var(--color-text);
  transition: transform var(--transition-base);
}

.app-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  margin: 0;
}

.app-title a {
  color: var(--color-text);
  text-decoration: none;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.user-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.user-menu-btn:hover {
  background: var(--color-surface);
}

.user-icon {
  font-size: var(--font-size-lg);
}

@media (max-width: 767px) {
  .header-content {
    padding: var(--spacing-sm) var(--spacing-md);
  }
  
  .app-title {
    font-size: var(--font-size-lg);
  }
}
</style>
