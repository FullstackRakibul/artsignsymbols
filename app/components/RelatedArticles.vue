<template>
  <section class="py-10 border-t border-[var(--border-light)]">
    <h2 class="text-2xl md:text-3xl font-bold mb-8 text-[var(--foreground)]">Related Artworks</h2>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <NuxtLink v-for="article in articles" :key="article.id" :to="`/article/${article.slug || article.id}`"
        class="block">
        <ArticleCard :title="article.title" :excerpt="article.excerpt" :image="article.image"
          :category="article.category" :author="article.author" :publish-date="article.publishDate" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Article {
  id: number
  slug?: string
  title: string
  excerpt: string
  image: string
  category: string
  author: string
  publishDate: string
}

defineProps<{
  articles?: Article[]
}>()
</script>