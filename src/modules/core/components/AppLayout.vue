<template>
  <div class="app-layout">
    <AppHeader />
    
    <div class="layout-container">
      <AppSidebar v-if="!isMobile" />
      
      <main id="main-content" class="main-content" tabindex="-1">
        <slot />
      </main>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useResponsive } from '../composables/responsive/useResponsive'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import AppFooter from './AppFooter.vue'

const { isMobile } = useResponsive()
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-container {
  flex: 1;
  display: flex;
}

.main-content {
  flex: 1;
  padding: var(--spacing-lg);
  outline: none;
}

@media (max-width: 767px) {
  .main-content {
    padding: var(--spacing-md);
  }
}
</style>
