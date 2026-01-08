<template>
  <div class="min-h-screen flex flex-col pb-20 md:pb-0">
    <!-- Header -->
    <header class="sticky top-0 z-30 bg-white border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div class="flex items-center gap-4 mb-4">
          <NuxtLink to="/" class="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span class="text-sm">Back</span>
          </NuxtLink>
        </div>

        <SearchInput v-model="searchQuery" @search="handleSearch" />

        <p v-if="searchResults.length > 0" class="text-sm text-muted mt-4">
          {{ searchResults.length }} result{{ searchResults.length !== 1 ? 's' : '' }} found for "{{ searchQuery }}"
        </p>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8">
      <div v-if="searchQuery === ''" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h2 class="text-2xl font-serif font-bold text-foreground mb-2">Start Exploring</h2>
        <p class="text-muted">Search for artworks, artists, techniques, or historical periods</p>
      </div>

      <div v-else-if="searchResults.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 class="text-2xl font-serif font-bold text-foreground mb-2">No Results Found</h2>
        <p class="text-muted">Try a different search term or browse our categories</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ArticleCard v-for="article in searchResults" :key="article.id" :title="article.title"
          :excerpt="article.excerpt" :image="article.image" :category="article.category" :author="article.author"
          :publish-date="article.publishDate" />
      </div>
    </main>

    <!-- Mobile bottom navigation -->
    <MobileBottomNav @search="$router.push('/search')" @categories="showCategoriesModal = true"
      @saved="showSavedModal = true" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'default'
})

const searchQuery = ref('')
const showCategoriesModal = ref(false)
const showSavedModal = ref(false)

// Mock articles for search
const allArticles = [
  {
    id: 1,
    title: 'The Secrets of Perspective in Renaissance Painting',
    excerpt: 'Discover how Leonardo and Brunelleschi revolutionized spatial representation through linear perspective...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'Techniques',
    author: 'Dr. Isabella Rossi',
    publishDate: '2024-01-15'
  },
  {
    id: 2,
    title: 'Symbolism in Botticelli\'s Primavera',
    excerpt: 'Unraveling the complex mythological and astrological meanings hidden within this masterpiece...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'Symbolism',
    author: 'Prof. Marco Vitruvio',
    publishDate: '2024-01-12'
  },
  {
    id: 3,
    title: 'The Workshop of Raphael: Masters and Apprentices',
    excerpt: 'How Raphael\'s studio became the epicenter of High Renaissance innovation and technique...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'High Renaissance',
    author: 'Dr. Lucia Giordano',
    publishDate: '2024-01-08'
  },
  {
    id: 4,
    title: 'Oil Painting Techniques of the Flemish Masters',
    excerpt: 'Understanding the revolutionary glazing techniques that defined Northern European painting...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'Techniques',
    author: 'Dr. Isabella Rossi',
    publishDate: '2024-01-05'
  },
  {
    id: 5,
    title: 'Michelangelo\'s Sistine Chapel: Technical Marvel',
    excerpt: 'The anatomical precision and architectural genius that transformed ceiling painting forever...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'High Renaissance',
    author: 'Dr. Giovanni Bronzino',
    publishDate: '2024-01-02'
  },
  {
    id: 6,
    title: 'The Genius of Leonardo\'s Sfumato',
    excerpt: 'Exploring the subtle technique that creates psychological depth and emotional resonance...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'Techniques',
    author: 'Prof. Marco Vitruvio',
    publishDate: '2023-12-28'
  },
  {
    id: 7,
    title: 'The Medici Family and Artistic Patronage',
    excerpt: 'How the powerful Medici dynasty shaped the Renaissance through strategic art patronage...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'Renaissance',
    author: 'Dr. Lucia Giordano',
    publishDate: '2023-12-22'
  },
  {
    id: 8,
    title: 'Brunelleschi\'s Dome: Engineering as Art',
    excerpt: 'The architectural triumph that defined the Florence skyline and inspired Renaissance thought...',
    image: '/placeholder.svg?height=256&width=512',
    category: 'Renaissance',
    author: 'Prof. Marco Vitruvio',
    publishDate: '2023-12-18'
  }
]

// Search results computed property
const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return []

  const query = searchQuery.value.toLowerCase()
  return allArticles.filter(article =>
    article.title.toLowerCase().includes(query) ||
    article.excerpt.toLowerCase().includes(query) ||
    article.category.toLowerCase().includes(query) ||
    article.author.toLowerCase().includes(query)
  )
})

const handleSearch = () => {
  // Search is already filtered by computed property
}
</script>