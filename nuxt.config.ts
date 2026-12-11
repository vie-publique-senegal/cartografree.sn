// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/color-mode',
    '@nuxtjs/seo',
    'nuxt-gtag'
  ],

  gtag: {
    enabled: !!process.env.GOOGLE_ANALYTICS_ID,
    id: process.env.GOOGLE_ANALYTICS_ID,
    config: {
      page_title: 'CartograFreeSenegal',
      anonymize_ip: true,
      cookie_domain: 'cartografree.sn',
      cookie_expires: 28 * 24 * 60 * 60, // 28 jours en secondes
      send_page_view: true
    }
  },

  // Images Directus optimisées : Directus redimensionne/convertit,
  // le navigateur ne voit que le proxy Nitro /api/assets (jamais l'URL Directus)
  image: {
    provider: 'directus',
    directus: {
      baseURL: '/api/assets/'
    },
    quality: 75,
    format: ['webp']
  },

  colorMode: {
    classSuffix: '',
    preference: 'dark',
    fallback: 'dark'
  },

  sitemap: {
    // Pages dynamiques (fiches victimes) récupérées depuis Directus
    sources: ['/api/__sitemap__/victimes'],
    exclude: ['/actualites/**', '/manifestations/**']
  },

  site: {
    url: 'https://cartografree.sn',
    name: 'CartograFreeSenegal',
    description: 'Mémorial des victimes des manifestations au Sénégal',
    defaultLocale: 'fr',
    identity: {
      type: 'Organization'
    },
    twitter: '@cartografreesn'
  },

  // Les balises og:image sont definies manuellement dans app.head / useHead,
  // pas de generation d'images OG (evite la dependance native @takumi-rs/core)
  ogImage: {
    enabled: false
  },

  app: {
    head: {
      title: 'CartograFreeSenegal',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Mémorial des victimes des manifestations au Sénégal' },
        
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://cartografree.sn' },
        { property: 'og:title', content: 'CartograFreeSenegal' },
        { property: 'og:description', content: 'Mémorial des victimes des manifestations au Sénégal' },
        { property: 'og:image', content: 'https://cartografree.sn/images/partage.jpeg' },
        { property: 'og:image:alt', content: 'Logo CartograFreeSenegal' },
        
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@cartografreesn' },
        { name: 'twitter:title', content: 'CartograFreeSenegal' },
        { name: 'twitter:description', content: 'Mémorial des victimes des manifestations au Sénégal' },
        { name: 'twitter:image', content: 'https://cartografree.sn/images/partage.jpeg' },
        { name: 'twitter:image:alt', content: 'Logo CartograFreeSenegal' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  runtimeConfig: {
    // Privé (serveur Nitro uniquement) : jamais envoyé au navigateur.
    // Surchargeable au runtime via NUXT_DIRECTUS_URL / NUXT_DIRECTUS_TOKEN.
    directusUrl: process.env.DIRECTUS_URL,
    directusToken: process.env.DIRECTUS_TOKEN,
    public: {
      siteUrl: 'https://cartografree.sn',
      siteName: 'CartograFreeSenegal',
      siteDescription: 'Mémorial des victimes des manifestations au Sénégal',
      language: 'fr',
      googleAnalyticsId: process.env.GOOGLE_ANALYTICS_ID,
      useLocalData: process.env.USE_LOCAL_DATA === 'true'
    }
  },

  compatibilityDate: '2025-03-03'
})