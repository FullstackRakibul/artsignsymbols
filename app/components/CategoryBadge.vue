<template>
  <button class="badge transition-all duration-200" :class="[
    isActive
      ? 'bg-[var(--accent-gold)] text-white shadow-sm'
      : 'bg-[var(--border-light)] text-[var(--muted)] hover:bg-[var(--accent-gold-light)] hover:text-[#7a5f2a]'
  ]" :aria-pressed="isActive" @click="$emit('select', label)">
    {{ label }}
  </button>
</template>

<script setup lang="ts">
defineProps({
  label: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  }
})

defineEmits(['select'])
</script>