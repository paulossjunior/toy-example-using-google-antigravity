<template>
  <AppLayout>
    <div class="users-view">
      <header class="view-header">
        <div class="header-text">
          <h1>Users</h1>
          <p class="subtitle">Manage system users and their roles</p>
        </div>
        <BaseButton @click="showAddModal = true">
          Add User
        </BaseButton>
      </header>

      <BaseCard>
        <BaseTable
          :columns="columns"
          :data="users"
          :loading="loading"
          actions
        >
          <template #cell-status="{ value }">
            <span :class="['status-badge', `status-${value}`]">
              {{ value }}
            </span>
          </template>

          <template #cell-role="{ value }">
            <span class="role-badge">{{ value }}</span>
          </template>

          <template #actions="{ row }">
            <div class="action-buttons">
              <BaseButton size="small" variant="secondary" @click="editUser(row)">
                Edit
              </BaseButton>
              <BaseButton size="small" variant="danger" @click="deleteUser(row)">
                Delete
              </BaseButton>
            </div>
          </template>
        </BaseTable>
      </BaseCard>

      <!-- Add User Modal -->
      <BaseModal
        :is-open="showAddModal"
        title="Add New User"
        @close="showAddModal = false"
      >
        <form @submit.prevent="saveUser" class="user-form">
          <FormField label="Full Name" required>
            <BaseInput v-model="newUser.name" placeholder="e.g. John Doe" required />
          </FormField>
          
          <FormField label="Email Address" required>
            <BaseInput type="email" v-model="newUser.email" placeholder="john@example.com" required />
          </FormField>
          
          <div class="form-actions">
            <BaseButton type="button" variant="secondary" @click="showAddModal = false">
              Cancel
            </BaseButton>
            <BaseButton type="submit" :loading="saving">
              Create User
            </BaseButton>
          </div>
        </form>
      </BaseModal>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppLayout from '@/modules/core/components/AppLayout.vue'
import { BaseButton, BaseCard, BaseTable, BaseModal } from '@/modules/shared/components/ui'
import { BaseInput, FormField } from '@/modules/shared/components/forms'
import { usersService } from '../services/users.service'
import type { User } from '../types/user.types'

const users = ref<User[]>([])
const loading = ref(false)
const showAddModal = ref(false)
const saving = ref(false)

const newUser = ref({
  name: '',
  email: ''
})

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'lastLogin', label: 'Last Login' }
]

const loadUsers = async () => {
  loading.value = true
  try {
    users.value = await usersService.getUsers()
  } finally {
    loading.value = false
  }
}

const editUser = (user: User) => {
  console.log('Edit user', user)
}

const deleteUser = (user: User) => {
  if (confirm(`Are you sure you want to delete ${user.name}?`)) {
    users.value = users.value.filter(u => u.id !== user.id)
  }
}

const saveUser = async () => {
  saving.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    users.value.unshift({
      id: Date.now().toString(),
      name: newUser.value.name,
      email: newUser.value.email,
      role: 'viewer',
      status: 'active',
      lastLogin: new Date().toISOString()
    })
    
    showAddModal.value = false
    newUser.value = { name: '', email: '' }
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadUsers()
})
</script>

<style scoped>
.users-view {
  max-width: 1400px;
  margin: 0 auto;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
}

.header-text h1 {
  margin: 0;
  font-size: var(--font-size-3xl);
}

.subtitle {
  color: var(--color-text-light);
  margin: var(--spacing-xs) 0 0 0;
}

.status-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: capitalize;
}

.status-active {
  background: #e8f5e9;
  color: var(--color-success);
}

.status-inactive {
  background: #f5f5f5;
  color: var(--color-text-light);
}

.role-badge {
  background: #e3f2fd;
  color: #01579b;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: var(--font-size-xs);
  font-weight: 500;
  text-transform: uppercase;
}

.action-buttons {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
}

.user-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}
</style>
