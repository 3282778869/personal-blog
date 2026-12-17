<script setup lang="ts">
import { getSkill, skills } from '~/data/portfolio-content'
import { guides } from '~/data/beginner-content'
import { joinKeywords, siteSeo, skillKeywords } from '~/data/seo-content'

const route = useRoute()
const skill = computed(() => getSkill(String(route.params.slug)))
const guide = computed(() => guides[String(route.params.slug)])
if (!skill.value) throw createError({ statusCode: 404, statusMessage: '能力页面不存在' })

const keywords = computed(() => skillKeywords[skill.value!.slug] ?? [skill.value!.name, '前端开发', '前端工程实践'])

useSeoMeta({
  title: () => `${skill.value!.name}：${keywords.value.slice(0, 2).join('、')}`,
  description: () => `${skill.value!.intro} 重点包括${keywords.value.slice(0, 4).join('、')}。`,
  keywords: () => joinKeywords(keywords.value),
  ogTitle: () => `${skill.value!.name} · ${siteSeo.name}`,
  ogDescription: () => skill.value!.intro,
  ogType: 'article'
})
useHead(() => ({
  titleTemplate: '%s · 肥猫开发指南',
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: skill.value!.name,
        description: skill.value!.intro,
        inLanguage: 'zh-CN',
        keywords: keywords.value,
        author: { '@type': 'Person', name: siteSeo.author }
      })
    }
  ]
}))
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <LearningLayout>
    <article v-if="skill" class="content-detail">
      <header class="content-detail__hero">
        <NuxtLink class="content-detail__back" to="/frontend-skills">← 返回核心能力</NuxtLink>
        <p class="eyebrow">核心能力 / {{ skill.summary }}</p>
        <h1>{{ skill.name }}</h1>
        <p>{{ skill.intro }}</p>
        <p class="eyebrow">相关主题 / {{ keywords.join(' · ') }}</p>
      </header>
      <section v-if="guide" class="beginner-guide">
        <div><p class="eyebrow">先用白话理解</p><h2>这项能力到底是什么？</h2><p>{{ guide.plain }}</p></div>
        <aside><strong>举个例子</strong><p>{{ guide.scenario }}</p></aside>
      </section>
      <section class="content-detail__section" aria-labelledby="principles-title">
        <h2 id="principles-title">我的判断方式</h2>
        <div class="detail-principles">
          <article v-for="(principle, index) in skill.principles" :key="principle.title">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <h3>{{ principle.title }}</h3>
            <p>{{ principle.text }}</p>
          </article>
        </div>
      </section>
      <section class="content-detail__section detail-checklist" aria-labelledby="checklist-title">
        <div><p class="eyebrow">交付检查</p><h2 id="checklist-title">落地时会确认什么</h2></div>
        <ul><li v-for="item in skill.checklist" :key="item">{{ item }}</li></ul>
      </section>
      <section v-if="guide" class="content-detail__section beginner-actions">
        <div><h2>可以怎样一步步做</h2><ol><li v-for="step in guide.steps" :key="step">{{ step }}</li></ol></div>
        <div><h2>常见误区</h2><ul><li v-for="item in guide.pitfalls" :key="item">{{ item }}</li></ul></div>
      </section>
      <section v-if="guide" class="beginner-terms"><h2>术语解释</h2><ul><li v-for="term in guide.terms" :key="term">{{ term }}</li></ul></section>
      <nav class="detail-related" aria-label="其他核心能力">
        <NuxtLink v-for="item in skills.filter(item => item.slug !== skill!.slug)" :key="item.slug" :to="`/skills/${item.slug}`">{{ item.name }}</NuxtLink>
      </nav>
    </article>
    </LearningLayout>
    <SiteFooter />
  </main>
</template>
