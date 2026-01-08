<template>
  <nav class="fixed bottom-0 left-0 right-0 md:hidden bg-white/95 backdrop-blur-sm border-t z-40"
    style="border-color: var(--border-light); padding-bottom: env(safe-area-inset-bottom, 0);"
    aria-label="Mobile navigation">
    <div class="flex items-center justify-around h-16">
      <NuxtLink to="/" class="nav-item" :class="{ 'nav-item-active': isHomeActive }" aria-label="Go to home">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span>Home</span>
      </NuxtLink>

      <button class="nav-item" aria-label="Open search" @click="$emit('search')">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span>Search</span>
      </button>

      <button class="nav-item" aria-label="Browse eras and categories" @click="$emit('categories')">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <span>Eras</span>
      </button>

      <button class="nav-item" aria-label="View saved articles" @click="$emit('saved')">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
        <span>Saved</span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isHomeActive = computed(() => route.path === '/')

defineEmits(['search', 'categories', 'saved'])
</script>

<style scoped>
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.5rem 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  transition: color 0.2s ease;
  color: var(--muted);
}

.nav-item:hover,
.nav-item:active {
  color: var(--foreground);
}

.nav-item-active {
  color: var(--accent-sepia);
}
</style>