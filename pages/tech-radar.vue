<script setup lang="ts">
type RadarItem = {
  title: string
  status: string
  text: string
  tags: string[]
  source: string
  href: string
}

const { t, tm } = useI18n()
const radarItems = computed(() => tm('techRadar.items') as unknown as RadarItem[])

useSeoMeta({
  title: () => t('techRadar.seoTitle'),
  description: () => t('techRadar.description')
})

useHead({
  titleTemplate: () => `%s · ${t('seo.siteName')}`
})
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />

    <section class="subpage-hero" aria-labelledby="radar-title">
      <div>
        <p class="eyebrow">{{ t('techRadar.eyebrow') }}</p>
        <h1 id="radar-title">{{ t('techRadar.title') }}</h1>
        <p>{{ t('techRadar.description') }}</p>
      </div>
      <aside class="subpage-hero__panel">
        <span>{{ t('techRadar.panelLabel') }}</span>
        <strong>{{ t('techRadar.panelValue') }}</strong>
        <p>{{ t('techRadar.panelText') }}</p>
      </aside>
    </section>

    <section class="section radar-section" aria-label="Frontend technology radar">
      <article v-for="item in radarItems" :key="item.title" class="radar-card">
        <div class="radar-card__top">
          <span>{{ item.status }}</span>
          <a :href="item.href" target="_blank" rel="noreferrer">{{ item.source }}</a>
        </div>
        <h2>{{ item.title }}</h2>
        <p>{{ item.text }}</p>
        <div class="radar-card__tags">
          <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
        </div>
      </article>
    </section>
    <SiteFooter />
  </main>
</template>
