<script setup lang="ts">
const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div>
        <strong>{{ t('seo.siteName') }}</strong>
        <p>{{ t('seo.description') }}</p>
      </div>
      <nav aria-label="页尾导航">
        <NuxtLink to="/">{{ t('nav.home') }}</NuxtLink>
        <NuxtLink to="/projects">{{ t('nav.lab') }}</NuxtLink>
        <NuxtLink to="/tech-radar">{{ t('nav.radar') }}</NuxtLink>
        <NuxtLink to="/tools">{{ t('nav.playbook') }}</NuxtLink>
        <a href="mailto:pini001206@163.com">{{ t('nav.contact') }}</a>
      </nav>
      <small>© {{ year }} Fei Mao</small>
    </div>
  </footer>
</template>
