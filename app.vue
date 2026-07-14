<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/$/, '')

useHead(() => ({
  link: siteUrl
    ? [{ rel: 'canonical', href: `${siteUrl}${route.path === '/' ? '' : route.path}` }]
    : []
}))
</script>

<template>
  <NuxtPage />
</template>
