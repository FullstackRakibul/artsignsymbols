<template>
  <section class="relative w-full h-[400px] md:h-[500px] lg:h-[560px] overflow-hidden rounded-xl group">
    <!-- Hero background image with overlay -->
    <div class="absolute inset-0">
      <img v-if="featuredImage" :src="featuredImage" :alt="title"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div v-else class="w-full h-full bg-gradient-to-b from-[var(--border-light)] to-[var(--border-medium)]" />
      <!-- Refined gradient overlay -->
      <div class="absolute inset-0 gradient-overlay" />
    </div>

    <!-- Centered text overlay -->
    <div class="relative h-full flex flex-col items-center justify-end text-center px-6 pb-10 md:pb-12 gap-4">
      <span v-if="category" class="badge badge-accent">{{ category }}</span>

      <h1
        class="text-white text-balance text-3xl md:text-5xl lg:text-6xl font-bold max-w-4xl leading-tight drop-shadow-lg">
        {{ title }}
      </h1>

      <div class="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-white/90 text-sm md:text-base">
        <span class="font-medium">{{ author }}</span>
        <span class="opacity-60">•</span>
        <time :datetime="publishDate">{{ formatDate(publishDate) }}</time>
        <template v-if="readingTime">
          <span class="opacity-60">•</span>
          <span class="flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ readingTime }} min read
          </span>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true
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
    required: true
  },
  featuredImage: {
    type: String,
    default: null
  },
  readingTime: {
    type: Number,
    default: null
  }
})

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
</script>