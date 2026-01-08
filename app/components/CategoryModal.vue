<template>
  <Teleport to="body">
    <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0"
      enter-to-class="opacity-100" leave-active-class="transition-all duration-300" leave-from-class="opacity-100"
      leave-to-class="opacity-0">
      <div v-if="isOpen" class="fixed inset-0 z-50 bg-black/50 md:hidden" @click="$emit('close')" />
    </Transition>

    <Transition enter-active-class="transition-all duration-300" enter-from-class="translate-y-full"
      enter-to-class="translate-y-0" leave-active-class="transition-all duration-300" leave-from-class="translate-y-0"
      leave-to-class="translate-y-full">
      <div v-if="isOpen"
        class="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-lg p-6 md:hidden max-h-[80vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-serif font-bold text-foreground">Explore by Era</h2>
          <button @click="$emit('close')" class="text-muted hover:text-foreground transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="space-y-3">
          <button v-for="category in categories" :key="category"
            class="w-full text-left px-4 py-3 rounded-lg transition-colors border"
            :class="isActive(category) ? 'bg-amber-50 border-amber-300 text-foreground font-medium' : 'border-gray-200 text-foreground hover:bg-gray-50'"
            @click="$emit('select', category)">
            {{ category }}
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  categories: {
    type: Array,
    default: () => []
  },
  activeCategory: {
    type: String,
    default: null
  }
})

defineEmits(['close', 'select'])

const activeCategory = ref(null); // Declare the variable here

const isActive = (category: string) => {
  return category === activeCategory.value
}
</script>