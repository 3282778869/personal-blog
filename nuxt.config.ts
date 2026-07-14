export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      siteUrl: ''
    }
  },
  ssr: true,
  compatibilityDate: '2025-01-01',
  modules: ['@nuxtjs/i18n'],
  css: ['~/assets/css/main.scss'],
  i18n: {
    locales: [
      { code: 'zh-CN', language: 'zh-CN', name: '简体中文' }
    ],
    defaultLocale: 'zh-CN',
    strategy: 'no_prefix',
    detectBrowserLanguage: false
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'zh-CN'
      },
      titleTemplate: '%s · Fei Mao',
      meta: [
        { name: 'theme-color', content: '#ffffff' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'baidu-site-verification', content: 'codeva-UeMYLNIdOD' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        {
          rel: 'preload',
          href: '/images/hero-bright-engineering.svg',
          as: 'image',
          fetchpriority: 'high'
        }
      ]
    }
  },
  routeRules: {
    '/': {
      prerender: true
    },
    '/frontend-playbook': { redirect: '/tools' },
    '/robots.txt': { headers: { 'cache-control': 'public, max-age=3600' } },
    '/sitemap.xml': { headers: { 'cache-control': 'public, max-age=3600' } }
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  },
  vite: {
    optimizeDeps: {
      exclude: ['gsap', 'gsap/ScrollTrigger']
    }
  },
  experimental: {
    appManifest: false,
    payloadExtraction: true
  }
})
