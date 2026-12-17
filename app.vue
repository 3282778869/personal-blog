<script setup lang="ts">
persistProjects()
usePageViews()
const { record } = useStudioStats()
onMounted(() => record('visit'))
const route = useRoute()
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/$/, '')

useHead(() => ({
  link: siteUrl
    ? [{ rel: 'canonical', href: `${siteUrl}${route.path === '/' ? '' : route.path}` }]
    : [],
  meta: [
    { property: 'og:url', content: siteUrl ? `${siteUrl}${route.path === '/' ? '' : route.path}` : route.path }
  ]
}))
</script>

<template>
  <NuxtPage />
</template>
