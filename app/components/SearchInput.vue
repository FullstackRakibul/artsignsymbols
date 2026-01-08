<template>
  <div class="relative">
    <!-- Search icon -->
    <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none" style="color: #8b8680;"
      fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>

    <!-- Search input -->
    <input type="search" :value="modelValue" placeholder="Search artworks, artists, techniques..."
      class="w-full py-2.5 pl-10 pr-4 rounded-lg text-sm border transition-all duration-200"
      style="background: var(--background-paper); border-color: var(--border-light); color: var(--foreground);"
      aria-label="Search artworks" @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @keyup.enter="$emit('search')" />
  </div>
</template>

<script setup lang="ts">
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue', 'search'])
</script>

<style scoped>
input::placeholder {
  color: #8b8680;
}

input:focus {
  outline: none;
  border-color: #c4a35a;
  box-shadow: 0 0 0 3px rgba(196, 163, 90, 0.15);
}
</style>