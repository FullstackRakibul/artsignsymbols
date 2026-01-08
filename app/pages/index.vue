<template>
  <div class="min-h-screen flex flex-col pb-20 md:pb-0">
    <!-- Minimal Header - Single Row -->
    <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[var(--border-light)]">
      <div class="max-w-7xl mx-auto px-4 md:px-6 h-14 flex flex-row items-center justify-between gap-4">
        <!-- Logo -->
        <NuxtLink to="/"
          class="text-xl font-bold whitespace-nowrap text-[var(--foreground)] hover:text-[var(--accent-sepia)] transition-colors">
          artsignsymbols
        </NuxtLink>

        <!-- Right side icons -->
        <div class="flex flex-row items-center gap-1 flex-shrink-0">
          <!-- Search button -->
          <button @click="showSearchModal = true"
            class="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border-light)] transition-colors"
            aria-label="Search">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <!-- Menu button -->
          <button @click="showMenuModal = true"
            class="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border-light)] transition-colors"
            aria-label="Menu">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8">
      <!-- Featured article hero -->
      <div class="mb-12">
        <NuxtLink to="/article/secrets-of-perspective" class="block">
          <HeroFeaturedPost title="The Secrets of Perspective in Renaissance Painting" category="Techniques"
            author="Dr. Isabella Rossi" publish-date="2024-01-15" featured-image="/images/renaissance-hero.png"
            :reading-time="8" />
        </NuxtLink>
      </div>

      <!-- Category filters -->
      <div class="mb-8">
        <h2 class="text-lg font-bold text-[var(--foreground)] mb-4">Explore by Era</h2>
        <div class="flex flex-wrap gap-3">
          <CategoryBadge v-for="cat in categories" :key="cat" :label="cat" :is-active="activeCategory === cat"
            @select="activeCategory = cat" />
          <CategoryBadge label="All Artworks" :is-active="activeCategory === null" @select="activeCategory = null" />
        </div>
      </div>

      <!-- Articles grid with sidebar -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main articles grid -->
        <div class="lg:col-span-2">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <NuxtLink v-for="article in filteredArticles" :key="article.id" :to="`/article/${article.slug}`"
              class="block">
              <ArticleCard :title="article.title" :excerpt="article.excerpt" :image="article.image"
                :category="article.category" :author="article.author" :publish-date="article.publishDate" />
            </NuxtLink>
          </div>

          <!-- Load more button -->
          <div class="mt-8 text-center">
            <button class="button-secondary px-6 py-2">
              Load More Essays
            </button>
          </div>
        </div>

        <!-- Sidebar -->
        <FeaturedSidebar :featured-posts="featuredPosts" :latest-posts="latestPosts" :eras="categories" />
      </div>
    </main>

    <!-- Mobile bottom navigation -->
    <MobileBottomNav @search="showSearchModal = true" @categories="showCategoriesModal = true"
      @saved="showSavedModal = true" />

    <!-- Search modal (mobile) -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showSearchModal"
          class="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20 md:hidden"
          @click="showSearchModal = false">
          <div class="bg-white w-11/12 rounded-xl p-6 shadow-xl" @click.stop>
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-bold">Search Artworks</h2>
              <button @click="showSearchModal = false"
                class="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors" aria-label="Close search">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <SearchInput v-model="mobileSearchQuery" @search="handleMobileSearch" />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { definePageMeta, useRouter } from '#imports'

definePageMeta({
  layout: 'default'
})

// SEO meta
useSeoMeta({
  title: 'artsignsymbols — Art, Signs & Symbols',
  description: 'Exploring Renaissance painting, classical artists, movements, symbolism, and techniques. Museum-grade art analysis for curious minds.',
  ogTitle: 'artsignsymbols — Art, Signs & Symbols',
  ogDescription: 'Exploring Renaissance painting, classical artists, and historical art techniques.',
  ogType: 'website'
})

const router = useRouter()
const searchQuery = ref('')
const mobileSearchQuery = ref('')
const activeCategory = ref<string | null>(null)
const showSearchModal = ref(false)
const showCategoriesModal = ref(false)
const showSavedModal = ref(false)
const showMenuModal = ref(false)

const categories = [
  'Renaissance',
  'High Renaissance',
  'Early Renaissance',
  'Baroque',
  'Symbolism',
  'Techniques'
]

// Mock data for featured articles with real images
const articles = [
  {
    id: 1,
    slug: 'secrets-of-perspective',
    title: 'The Secrets of Perspective in Renaissance Painting',
    excerpt: 'Discover how Leonardo and Brunelleschi revolutionized spatial representation through linear perspective...',
    image: '/images/renaissance-hero.png',
    category: 'Techniques',
    author: 'Dr. Isabella Rossi',
    publishDate: '2024-01-15'
  },
  {
    id: 2,
    slug: 'botticelli-primavera-symbolism',
    title: 'Symbolism in Botticelli\'s Primavera',
    excerpt: 'Unraveling the complex mythological and astrological meanings hidden within this masterpiece...',
    image: '/images/botticelli-primavera.png',
    category: 'Symbolism',
    author: 'Prof. Marco Vitruvio',
    publishDate: '2024-01-12'
  },
  {
    id: 3,
    slug: 'workshop-of-raphael',
    title: 'The Workshop of Raphael: Masters and Apprentices',
    excerpt: 'How Raphael\'s studio became the epicenter of High Renaissance innovation and technique...',
    image: '/images/medici-courtyard.png',
    category: 'High Renaissance',
    author: 'Dr. Lucia Giordano',
    publishDate: '2024-01-08'
  },
  {
    id: 4,
    slug: 'flemish-oil-techniques',
    title: 'Oil Painting Techniques of the Flemish Masters',
    excerpt: 'Understanding the revolutionary glazing techniques that defined Northern European painting...',
    image: '/images/flemish-portrait.png',
    category: 'Techniques',
    author: 'Dr. Isabella Rossi',
    publishDate: '2024-01-05'
  },
  {
    id: 5,
    slug: 'sistine-chapel-technical-marvel',
    title: 'Michelangelo\'s Sistine Chapel: Technical Marvel',
    excerpt: 'The anatomical precision and architectural genius that transformed ceiling painting forever...',
    image: '/images/sistine-chapel.png',
    category: 'High Renaissance',
    author: 'Dr. Giovanni Bronzino',
    publishDate: '2024-01-02'
  },
  {
    id: 6,
    slug: 'leonardo-sfumato-technique',
    title: 'The Genius of Leonardo\'s Sfumato',
    excerpt: 'Exploring the subtle technique that creates psychological depth and emotional resonance...',
    image: '/images/leonardo-study.png',
    category: 'Techniques',
    author: 'Prof. Marco Vitruvio',
    publishDate: '2023-12-28'
  }
]

const featuredPosts = [
  { id: 1, title: 'The Genius of Leonardo\'s Sfumato', author: 'Dr. Isabella Rossi' },
  { id: 2, title: 'Brunelleschi\'s Dome: Engineering as Art', author: 'Prof. Marco Vitruvio' },
  { id: 3, title: 'The Golden Ratio in Piero della Francesca', author: 'Dr. Lucia Giordano' }
]

const latestPosts = [
  { id: 1, title: 'Recent Discoveries in Vasari\'s Writings', date: '2024-01-15' },
  { id: 2, title: 'Conservation Techniques in Modern Museums', date: '2024-01-10' },
  { id: 3, title: 'The Legacy of the Medici Patronage', date: '2024-01-05' }
]

// Filter articles by category
const filteredArticles = computed(() => {
  if (!activeCategory.value) return articles
  return articles.filter(a => a.category === activeCategory.value)
})

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value)}`)
  }
}

const handleMobileSearch = () => {
  if (mobileSearchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(mobileSearchQuery.value)}`)
    showSearchModal.value = false
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>