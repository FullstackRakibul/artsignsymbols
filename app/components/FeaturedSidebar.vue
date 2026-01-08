<template>
  <aside class="space-y-6">
    <!-- Featured Posts Section -->
    <div class="card p-6">
      <h3 class="text-lg font-bold mb-4 text-[var(--foreground)]">Featured Artworks</h3>
      <div class="space-y-4">
        <div v-for="post in featuredPosts" :key="post.id"
          class="pb-4 border-b border-[var(--border-light)] last:border-0 last:pb-0 cursor-pointer group">
          <h4
            class="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent-sepia)] transition-colors line-clamp-2">
            {{ post.title }}
          </h4>
          <p class="text-xs text-[var(--muted-foreground)] mt-1">{{ post.author }}</p>
        </div>
      </div>
    </div>

    <!-- Categories Section -->
    <div class="card p-6">
      <h3 class="text-lg font-bold mb-4 text-[var(--foreground)]">Explore by Era</h3>
      <div class="flex flex-wrap gap-2">
        <NuxtLink v-for="era in eras" :key="era" :to="`/category/${era}`"
          class="badge badge-accent hover:bg-[var(--accent-gold)] hover:text-white transition-all duration-200">
          {{ era }}
        </NuxtLink>
      </div>
    </div>

    <!-- Latest Posts Section -->
    <div class="card p-6">
      <h3 class="text-lg font-bold mb-4 text-[var(--foreground)]">Latest Essays</h3>
      <div class="space-y-3">
        <div v-for="post in latestPosts" :key="post.id"
          class="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer group">
          <p class="text-sm font-medium group-hover:text-[var(--accent-sepia)] transition-colors">{{ post.title }}</p>
          <time :datetime="post.date" class="text-xs text-[var(--muted-foreground)]">{{ formatDate(post.date) }}</time>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
interface FeaturedPost {
  id: number
  title: string
  author: string
}

interface LatestPost {
  id: number
  title: string
  date: string
}

defineProps<{
  featuredPosts?: FeaturedPost[]
  latestPosts?: LatestPost[]
  eras?: string[]
}>()

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
</script>