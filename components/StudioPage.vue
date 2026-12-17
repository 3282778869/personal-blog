<script setup lang="ts">
const props = defineProps<{ title: string; intro: string; label: string }>()
useSeoMeta({ title: () => props.title, description: () => props.intro, ogTitle: () => props.title, ogDescription: () => props.intro })
useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <div id="top" class="fm fm-inner">
      <div class="fm-label">{{ label }}</div>
      <h1>{{ title }}</h1>
      <p>{{ intro }}</p>
      <slot />
    </div>
    <SiteFooter />
  </main>
</template>
