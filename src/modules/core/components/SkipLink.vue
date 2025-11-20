<template>
  <a href="#main-content" class="skip-link">
    Skip to main content
  </a>
</template>

<style scoped>
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-primary);
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  z-index: var(--z-tooltip);
  border-radius: var(--radius-md);
  font-weight: 600;
}

.skip-link:focus {
  top: 8px;
  left: 8px;
}
</style>
