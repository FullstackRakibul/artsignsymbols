<template>
  <article class="prose prose-lg max-w-3xl mx-auto">
    <!-- Article header -->
    <header class="mb-8 border-b border-gray-200 pb-8">
      <h1 class="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
        {{ title }}
      </h1>

      <div class="flex flex-col md:flex-row md:items-center gap-4 text-muted text-sm">
        <span>{{ author }}</span>
        <span class="hidden md:inline">•</span>
        <time :datetime="publishDate">{{ formatDate(publishDate) }}</time>
        <span v-if="readingTime" class="hidden md:inline">•</span>
        <span v-if="readingTime" class="md:inline">{{ readingTime }} min read</span>
      </div>
    </header>

    <!-- Featured image -->
    <figure v-if="featuredImage" class="my-8">
      <img :src="featuredImage" :alt="title" class="w-full rounded-lg" />
      <figcaption v-if="imageCaption" class="mt-4 text-sm text-muted italic">
        {{ imageCaption }}
      </figcaption>
    </figure>

    <!-- Rich content -->
    <div class="space-y-6 text-foreground leading-relaxed">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true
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
  imageCaption: {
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