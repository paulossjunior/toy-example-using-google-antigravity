<template>
  <aside class="app-sidebar" role="navigation" aria-label="Main navigation">
    <nav class="sidebar-nav">
      <ul role="list" class="nav-list">
        <li>
          <RouterLink to="/dashboard" class="nav-link" active-class="active">
            <span class="nav-icon">📊</span>
            <span class="nav-text">Dashboard</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/users" class="nav-link" active-class="active">
            <span class="nav-icon">👥</span>
            <span class="nav-text">Users</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/settings" class="nav-link" active-class="active">
            <span class="nav-icon">⚙️</span>
            <span class="nav-text">Settings</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.app-sidebar {
  width: 250px;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  padding: var(--spacing-lg);
  flex-shrink: 0;
}

.sidebar-nav {
  position: sticky;
  top: 80px;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  color: var(--color-text);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: background var(--transition-fast);
  min-height: 44px;
}

.nav-link:hover {
  background: var(--color-background);
}

.nav-link.active {
  background: var(--color-primary);
  color: white;
}

.nav-icon {
  font-size: var(--font-size-lg);
  width: 24px;
  text-align: center;
}

.nav-text {
  font-weight: 500;
}
</style>
