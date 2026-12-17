export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      goBackend: process.env.FEIMAO_GO === '1',
      siteUrl: 'https://feimao2005.com'
    }
  },
  ssr: true,
  compatibilityDate: '2025-01-01',
  modules: ['@nuxtjs/i18n'],
  css: ['~/assets/css/main.scss', '~/assets/css/studio.scss', '~/assets/css/support.scss', '~/assets/css/navigation.scss'],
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
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'author', content: '肥猫' },
        { name: 'baidu-site-verification', content: 'codeva-UeMYLNIdOD' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },
  routeRules: {
    '/': {
      prerender: true
    },
    '/support/tickets': { ssr:false },
    '/development-process': { redirect: { to: '/knowledge/process', statusCode: 301 } },
    '/learning-guide/frontend': { redirect: { to: '/learning-guide/vue3', statusCode: 301 } },
    '/projects': { redirect: { to: '/cases', statusCode: 302 } },
    '/frontend-playbook': { redirect: '/tools' },
    '/robots.txt': { headers: { 'cache-control': 'public, max-age=3600' } },
    '/sitemap.xml': { headers: { 'cache-control': 'public, max-age=3600' } }
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/', '/support', '/support/new', '/support/pricing', '/support/tickets', '/search', '/sitemap', '/studio-catalog.json', '/tools', '/tech-radar', '/robots.txt', '/sitemap.xml']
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
