<template>
  <div class="not-found">
    <h1>404 - Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
    <RouterLink to="/" class="home-link">Go to Dashboard</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  padding: var(--spacing-xl);
}

.not-found h1 {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-md);
}

.not-found p {
  color: var(--color-text-light);
  margin-bottom: var(--spacing-lg);
}

.home-link {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: background var(--transition-fast);
}

.home-link:hover {
  background: var(--color-primary-dark);
}
</style>
