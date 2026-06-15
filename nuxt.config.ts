export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-01-01',
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'zh-CN'
      },
      titleTemplate: '%s · 肥猫的前端札记',
      meta: [
        { name: 'theme-color', content: '#0d0e12' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        {
          rel: 'preload',
          href: '/images/hero-tech-blog.png',
          as: 'image',
          fetchpriority: 'high'
        }
      ]
    }
  },
  routeRules: {
    '/': {
      prerender: true
    }
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  },
  experimental: {
    payloadExtraction: true
  }
})
