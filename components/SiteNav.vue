<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const menuOpen = ref(false)
const isScrolled = ref(false)
const { t } = useI18n()
const route = useRoute()
const handleScroll = () => {
  isScrolled.value = window.scrollY > 48
}

useHead({
  htmlAttrs: { lang: 'zh-CN' },
  bodyAttrs: {
    class: 'portfolio-home',
    'data-theme': 'paper'
  },
  meta: [{ name: 'theme-color', content: '#ffffff' }]
})

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', handleScroll))

watch(() => route.fullPath, () => {
  menuOpen.value = false
})

function isCurrentPath(path: string) {
  return route.path === path ? 'page' : undefined
}

</script>

<template>
  <a class="skip-link" href="#main-content">跳至主要内容</a>
  <nav class="top-nav" :class="{ 'is-scrolled': isScrolled, 'is-open': menuOpen }" :aria-label="t('nav.aria')">
    <NuxtLink class="brand" to="/#top" :aria-label="t('nav.home')">
      <img class="brand__mark" src="/brand-logo.svg" width="42" height="42" alt="">
      <span class="brand__text">{{ t('nav.brand') }}</span>
    </NuxtLink>
    <button
      class="nav-menu-toggle"
      type="button"
      :aria-expanded="menuOpen"
      aria-controls="primary-navigation"
      aria-label="切换导航"
      @click="menuOpen = !menuOpen"
    >
      <span /><span /><span />
    </button>
    <div id="primary-navigation" class="nav-links">
      <NuxtLink
        to="/"
        :aria-current="isCurrentPath('/')"
      >{{ t('nav.tech') }}</NuxtLink>
      <NuxtLink
        to="/projects"
        :aria-current="isCurrentPath('/projects')"
      >{{ t('nav.lab') }}</NuxtLink>
      <NuxtLink to="/tech-radar" :aria-current="isCurrentPath('/tech-radar')">{{ t('nav.radar') }}</NuxtLink>
      <NuxtLink to="/tools" :aria-current="isCurrentPath('/tools')">{{ t('nav.playbook') }}</NuxtLink>
    </div>
    <div class="nav-tools">
      <a class="nav-action" href="mailto:pini001206@163.com">{{ t('nav.contact') }}</a>
    </div>
  </nav>
</template>
