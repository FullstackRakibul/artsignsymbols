<template>
  <article class="card overflow-hidden cursor-pointer group">
    <div class="relative overflow-hidden bg-[var(--border-light)] h-56 md:h-64">
      <!-- Image container with subtle hover effect -->
      <img v-if="image" :src="image" :alt="title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
      <div v-else class="w-full h-full bg-gradient-to-br from-[var(--border-light)] to-[var(--border-medium)]" />

      <!-- Subtle gradient overlay for text readability if needed -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>

    <div class="p-5 md:p-6 flex flex-col gap-3">
      <!-- Category badge -->
      <div v-if="category" class="flex gap-2">
        <span class="badge badge-accent text-xs">{{ category }}</span>
      </div>

      <!-- Article title -->
      <h3
        class="text-xl md:text-2xl font-bold text-[var(--foreground)] group-hover:text-[var(--accent-sepia)] transition-colors duration-200 line-clamp-2">
        {{ title }}
      </h3>

      <!-- Scholarly excerpt -->
      <p class="text-[var(--muted)] text-base leading-relaxed line-clamp-3">
        {{ excerpt }}
      </p>

      <!-- Footer metadata -->
      <div
        class="flex items-center justify-between text-sm text-[var(--muted-foreground)] pt-3 border-t border-[var(--border-light)]">
        <span class="font-medium">{{ author }}</span>
        <time :datetime="publishDate" class="text-xs">{{ formatDate(publishDate) }}</time>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: null
  },
  category: {
    type: String,
    default: 'Renaissance'
  },
  author: {
    type: String,
    default: 'Museum Archive'
  },
  publishDate: {
    type: String,
    default: ''
  }
})

const formatDate = (dateStr: string) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>