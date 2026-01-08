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
          <h2 class="text-xl font-serif font-bold text-foreground">Saved Artworks</h2>
          <button @click="$emit('close')" class="text-muted hover:text-foreground transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div v-if="savedArticles.length === 0" class="text-center py-8">
          <svg class="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <p class="text-muted">No saved artworks yet</p>
        </div>

        <div v-else class="space-y-3">
          <div v-for="article in savedArticles" :key="article.id"
            class="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
            <img :src="article.image" :alt="article.title" class="w-16 h-16 rounded object-cover" />
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-serif font-semibold text-foreground line-clamp-2">
                {{ article.title }}
              </h4>
              <p class="text-xs text-muted">{{ article.author }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  savedArticles: {
    type: Array,
    default: () => []
  }
})

defineEmits(['close'])
</script>