<script setup lang="ts">
import { skills } from '~/data/portfolio-content'
import { joinKeywords, siteSeo } from '~/data/seo-content'
const accents = ['teal', 'coral', 'amber', 'violet', 'lime', 'blue']
useSeoMeta({ title: '前端核心能力与工程方法', description: '首屏、组件、类型、动效、工程和体验质量的前端能力说明。', keywords: joinKeywords(siteSeo.keywords), ogType: 'website' })
useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>
<template><main id="main-content" class="site-shell subpage-shell" tabindex="-1"><SiteNav /><section class="subpage-hero"><div><p class="eyebrow">Frontend Skills</p><h1>前端核心能力与工程方法</h1><p>能力不是技术名词清单，而是面对真实项目时怎样判断、拆解和验收。</p></div><aside class="subpage-hero__panel"><span>能力范围</span><strong>{{ skills.length }} 个专题</strong><p>每项都包含白话说明、判断原则、执行步骤和检查清单。</p></aside></section><section class="section tools-section"><div class="tech-grid"><article v-for="(skill, index) in skills" :key="skill.slug" class="tech-card" :data-accent="accents[index]"><div class="tech-card__header"><h2>{{ skill.name }}</h2><span>{{ skill.summary }}</span></div><p>{{ skill.detail }}</p><NuxtLink class="tech-card__link" :to="`/skills/${skill.slug}`">查看能力详情 →</NuxtLink></article></div></section><SiteFooter /></main></template>
