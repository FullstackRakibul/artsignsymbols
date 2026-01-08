<template>
  <div class="min-h-screen flex flex-col pb-20 md:pb-0">
    <!-- Minimal Header with back link -->
    <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[var(--border-light)]">
      <div class="max-w-4xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
        <NuxtLink to="/"
          class="flex items-center gap-2 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span class="text-sm font-medium">artsignsymbols</span>
        </NuxtLink>
        <!-- Reading progress (desktop) -->
        <div class="hidden md:flex items-center gap-3">
          <span class="text-xs text-[var(--muted-foreground)]">{{ readingProgress }}%</span>
          <div class="w-20 h-1 bg-[var(--border-light)] rounded-full overflow-hidden">
            <div class="h-full progress-bar rounded-full" :style="{ width: `${readingProgress}%` }" />
          </div>
        </div>
      </div>
    </header>

    <!-- Article content -->
    <main class="flex-1 max-w-4xl mx-auto px-4 md:px-6 w-full">
      <!-- Featured image hero -->
      <div v-if="article.featuredImage" class="my-8 md:my-12">
        <figure>
          <img :src="article.featuredImage" :alt="article.title"
            class="w-full rounded-xl aspect-video object-cover shadow-lg" />
          <figcaption v-if="article.imageCaption" class="mt-4 text-center text-sm text-[var(--muted)] italic">
            {{ article.imageCaption }}
          </figcaption>
        </figure>
      </div>

      <!-- Article header -->
      <header class="mb-8 md:mb-12 border-b border-[var(--border-light)] pb-8">
        <div class="flex flex-wrap gap-2 mb-4">
          <span class="badge badge-accent">{{ article.category }}</span>
        </div>

        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 text-balance leading-tight">
          {{ article.title }}
        </h1>

        <div class="flex flex-col md:flex-row md:items-center gap-4 text-[var(--muted)] text-sm">
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-gold-light)] to-[var(--accent-sepia-light)]" />
            <div>
              <p class="font-medium text-[var(--foreground)]">{{ article.author }}</p>
              <p class="text-xs text-[var(--muted-foreground)]">Museum Contributor</p>
            </div>
          </div>
          <span class="hidden md:inline text-[var(--border-medium)]">•</span>
          <time :datetime="article.publishDate">{{ formatDate(article.publishDate) }}</time>
          <span class="hidden md:inline text-[var(--border-medium)]">•</span>
          <span class="flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ article.readingTime }} min read
          </span>
        </div>
      </header>

      <!-- Article body content -->
      <article class="prose prose-lg max-w-none mb-12 space-y-6 text-[var(--foreground)]">
        <p class="text-xl leading-relaxed">
          {{ article.introductionParagraph }}
        </p>

        <h2>The Foundation: Linear Perspective</h2>
        <p>
          Linear perspective, developed most rigorously by Filippo Brunelleschi and theorized by Leon Battista Alberti,
          represented a revolutionary departure from medieval artistic conventions. This mathematical system created the
          illusion of three-dimensional depth on a flat surface by converging orthogonal lines toward a vanishing point.
        </p>

        <blockquote>
          "Perspective is nothing more than seeing a place behind a pane of glass, smooth and transparent, on which the
          objects behind that glass are drawn." — Leon Battista Alberti
        </blockquote>

        <h2>Mastery Through Practice: The Workshop System</h2>
        <p>
          The Renaissance workshop system was the engine of artistic development. Young apprentices, often starting as
          children, spent years grinding pigments, preparing panels, and copying master works before advancing to more
          complex tasks. This hierarchical training ensured consistency in technique while allowing for individual
          innovation.
        </p>

        <p>
          Raphael's workshop in Rome became legendary for its efficiency and quality. Artists worked collaboratively,
          with the master designing compositions while assistants executed portions based on their skill level. This
          system produced some of history's most celebrated frescoes and altarpieces.
        </p>

        <h2>Color, Light, and Atmosphere</h2>
        <p>
          The development of oil paint technology, perfected by Flemish masters like Jan van Eyck, revolutionized how
          artists could achieve depth through atmospheric perspective. By layering thin glazes of translucent color,
          painters could create an illusion of aerial perspective—distant objects appearing softer and more blue-toned.
        </p>

        <p>
          Leonardo da Vinci's concept of <em>sfumato</em>—literally "smoking"—took this further, creating subtle
          transitions between tones without harsh lines. The Mona Lisa's enigmatic quality emerges partly from this
          technique, where soft edges and atmospheric haze create psychological ambiguity.
        </p>

        <div class="callout">
          <h3>Historical Context</h3>
          <p>
            The Quattrocento (15th century) witnessed an explosion of artistic innovation. Patronage from wealthy
            merchant families like the Medici provided the financial stability that allowed artists to experiment and
            perfect new techniques. The fall of Constantinople in 1453 brought Byzantine scholars and manuscripts to
            Italy, enriching intellectual discourse.
          </p>
        </div>

        <h2>The Anatomy Revolution</h2>
        <p>
          Michelangelo's obsessive study of human anatomy—gleaned partly from dissections—elevated figure drawing to an
          art form. His representations of muscle, tension, and movement created a new standard for depicting the human
          form. The contraposto stance, perfected during the Renaissance, gave figures a dynamic, life-like quality that
          medieval and Early Renaissance works lacked.
        </p>

        <p>
          This anatomical precision wasn't merely decorative. It conveyed meaning—the strain of muscles showed effort
          and emotion, while proportional relationships communicated hierarchical importance in religious compositions.
        </p>

        <h2>Conclusion: Art as Intellectual Pursuit</h2>
        <p>
          The Renaissance transformed painting from craft to intellectual pursuit. Artists were no longer mere artisans
          but learned professionals who studied mathematics, anatomy, optics, and philosophy. This synthesis of
          technical
          mastery and intellectual rigor produced works of unprecedented depth and sophistication.
        </p>

        <p>
          The secrets of Renaissance painting weren't magic—they were the fruits of systematic observation, mathematical
          precision, and tireless practice. Understanding these techniques allows us to appreciate not just the beauty
          of these works, but the genius behind them.
        </p>
      </article>

      <!-- Related articles section -->
      <RelatedArticles :articles="relatedArticles" />
    </main>

    <!-- Reading progress bar (mobile) -->
    <div class="fixed bottom-20 left-0 right-0 md:hidden h-1 bg-[var(--border-light)]">
      <div class="h-full progress-bar" :style="{ width: `${readingProgress}%` }" />
    </div>

    <!-- Mobile bottom navigation -->
    <MobileBottomNav @search="navigateTo('/search')" @categories="showCategoriesModal = true"
      @saved="showSavedModal = true" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { definePageMeta, useRouter } from '#imports'

definePageMeta({
  layout: 'default'
})

const router = useRouter()
const readingProgress = ref(0)
const showCategoriesModal = ref(false)
const showSavedModal = ref(false)

// SEO meta
useSeoMeta({
  title: 'The Secrets of Perspective in Renaissance Painting — artsignsymbols',
  description: 'Discover how Leonardo and Brunelleschi revolutionized spatial representation through linear perspective in Renaissance painting.',
  ogTitle: 'The Secrets of Perspective in Renaissance Painting',
  ogDescription: 'Discover how Leonardo and Brunelleschi revolutionized spatial representation through linear perspective.',
  ogType: 'article'
})

// Mock article data
const article = {
  id: 1,
  title: 'The Secrets of Perspective in Renaissance Painting',
  category: 'Techniques',
  author: 'Dr. Isabella Rossi',
  publishDate: '2024-01-15',
  featuredImage: '/images/renaissance-hero.png',
  imageCaption: 'Raphael\'s School of Athens demonstrates masterful use of linear perspective',
  readingTime: 8,
  introductionParagraph: 'The Renaissance marked a paradigm shift in how artists perceived and represented the world. The mastery of perspective, anatomy, and light didn\'t emerge from abstract theory alone, but from meticulous observation and rigorous mathematical principle. This essay explores the foundational techniques that transformed painting from medieval convention to Renaissance innovation.'
}

const relatedArticles = [
  {
    id: 2,
    slug: 'flemish-oil-techniques',
    title: 'Oil Painting Techniques of the Flemish Masters',
    excerpt: 'Understanding the revolutionary glazing techniques that defined Northern European painting...',
    image: '/images/flemish-portrait.png',
    category: 'Techniques',
    author: 'Dr. Isabella Rossi',
    publishDate: '2024-01-05'
  },
  {
    id: 3,
    slug: 'sistine-chapel-technical-marvel',
    title: 'Michelangelo\'s Sistine Chapel: Technical Marvel',
    excerpt: 'The anatomical precision and architectural genius that transformed ceiling painting forever...',
    image: '/images/sistine-chapel.png',
    category: 'High Renaissance',
    author: 'Dr. Giovanni Bronzino',
    publishDate: '2024-01-02'
  },
  {
    id: 4,
    slug: 'leonardo-sfumato-technique',
    title: 'The Genius of Leonardo\'s Sfumato',
    excerpt: 'Exploring the subtle technique that creates psychological depth and emotional resonance in masterworks...',
    image: '/images/leonardo-study.png',
    category: 'Techniques',
    author: 'Prof. Marco Vitruvio',
    publishDate: '2023-12-28'
  }
]

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const navigateTo = (path: string) => {
  router.push(path)
}

// Track reading progress on scroll
let scrollHandler: () => void

onMounted(() => {
  scrollHandler = () => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100)
    readingProgress.value = Math.round(scrollPercent)
  }

  window.addEventListener('scroll', scrollHandler, { passive: true })
})

onUnmounted(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler)
  }
})
</script>