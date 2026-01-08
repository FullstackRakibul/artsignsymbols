import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content', 
    'shadcn-nuxt'
  ],

  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  
  css: ['~/assets/css/tailwind.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'artsignsymbols — Art, Signs & Symbols',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Exploring Renaissance painting, classical artists, movements, symbolism, and techniques. Museum-grade art analysis for curious minds.' 
        },
        { name: 'theme-color', content: '#faf8f5' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'artsignsymbols' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },
})