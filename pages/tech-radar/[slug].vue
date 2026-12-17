<script setup lang="ts">
import { getRadarDetail, radarDetails, radarLearningMeta } from '~/data/learning-content'
import { joinKeywords, siteSeo } from '~/data/seo-content'

const route = useRoute()
const detail = computed(() => getRadarDetail(String(route.params.slug)))
if (!detail.value) throw createError({ statusCode: 404, statusMessage: '技术专题不存在' })
const learningMeta = computed(() => radarLearningMeta[detail.value!.slug])

useSeoMeta({
  title: () => `${detail.value!.title}：新手入门与示例`,
  description: () => detail.value!.beginnerSummary,
  keywords: () => joinKeywords([detail.value!.shortTitle, ...detail.value!.tags, '前端学习', '新手教程']),
  ogTitle: () => `${detail.value!.title} · ${siteSeo.name}`,
  ogDescription: () => detail.value!.summary,
  ogType: 'article'
})

useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <LearningLayout>
    <article v-if="detail" class="content-detail learning-detail">
      <header class="content-detail__hero">
        <NuxtLink class="content-detail__back" to="/tech-radar">← 返回技术地图</NuxtLink>
        <div class="article-detail__meta"><span>{{ detail.status }}</span><span>{{ detail.category }}</span><span>难度：{{ learningMeta.difficulty }}</span><span>建议周期：{{ learningMeta.duration }}</span></div>
        <h1>{{ detail.title }}</h1>
        <p>{{ detail.summary }}</p>
        <div class="article-detail__meta"><span v-for="tag in detail.tags" :key="tag">{{ tag }}</span></div>
      </header>

      <nav class="detail-toc" aria-label="本页目录">
        <a href="#plain">白话解释</a><a href="#decision">是否现在学</a><a href="#concepts">核心概念</a><a href="#example">最小示例</a><a href="#practice">动手练习</a><a href="#resources">官方资料</a>
      </nav>

      <section id="plain" class="beginner-guide">
        <div><p class="eyebrow">先用白话理解</p><h2>它到底是什么？</h2><p>{{ detail.beginnerSummary }}</p></div>
        <aside><strong>为什么值得学</strong><ul><li v-for="item in detail.whyItMatters" :key="item">{{ item }}</li></ul></aside>
      </section>

      <section id="decision" class="content-detail__section learning-decision">
        <div><p class="eyebrow">学习判断</p><h2>现在适不适合学？</h2><p>满足左侧情况可以开始；如果更符合右侧情况，先补基础通常更省时间。</p></div>
        <div class="learning-decision__columns">
          <article><span>适合开始</span><ul><li v-for="item in learningMeta.suitableFor" :key="item">{{ item }}</li></ul></article>
          <article><span>可以先等等</span><ul><li v-for="item in learningMeta.waitIf" :key="item">{{ item }}</li></ul></article>
        </div>
      </section>

      <section class="content-detail__section learning-prerequisites">
        <div><p class="eyebrow">学习前提</p><h2>开始之前先会这些</h2></div>
        <ul><li v-for="item in detail.prerequisites" :key="item">{{ item }}</li></ul>
      </section>

      <section id="concepts" class="content-detail__section">
        <p class="eyebrow">核心概念</p><h2>先抓住这三个重点</h2>
        <div class="detail-principles">
          <article v-for="(concept, index) in detail.concepts" :key="concept.title">
            <span>{{ String(index + 1).padStart(2, '0') }}</span><h3>{{ concept.title }}</h3><p>{{ concept.text }}</p>
          </article>
        </div>
      </section>

      <section id="example" class="problem-solution learning-example">
        <div class="problem-solution__answer"><span>最小示例</span><h2>{{ detail.exampleTitle }}</h2><p>{{ detail.exampleNote }}</p></div>
        <div class="code-example"><div><strong>{{ detail.shortTitle }}</strong><span>可以复制运行</span></div><pre><code>{{ detail.exampleCode }}</code></pre></div>
      </section>

      <section id="practice" class="content-detail__section learning-practice">
        <div><p class="eyebrow">动手练习</p><h2>按这个顺序做一遍</h2><p>不要只复制最小示例。下面三项能独立完成，说明你已经开始掌握这项技术。</p></div>
        <ol><li v-for="(task, index) in learningMeta.practiceTasks" :key="task"><span>{{ String(index + 1).padStart(2, '0') }}</span><p>{{ task }}</p></li></ol>
      </section>

      <section class="content-detail__section beginner-actions">
        <div><h2>初学者常见误区</h2><ul><li v-for="item in detail.pitfalls" :key="item">{{ item }}</li></ul></div>
        <div><h2>学完后的检查清单</h2><ul><li v-for="item in detail.checklist" :key="item">{{ item }}</li></ul></div>
      </section>

      <section id="resources" class="content-detail__section">
        <p class="eyebrow">官方资料</p><h2>继续学习与查阅</h2>
        <div class="resource-list">
          <a v-for="resource in detail.resources" :key="resource.href" :href="resource.href" target="_blank" rel="noopener noreferrer">
            <span><strong>{{ resource.label }}</strong><small>{{ resource.note }}</small></span><b>访问官网 ↗</b>
          </a>
        </div>
      </section>

      <nav class="detail-related" aria-label="其他技术专题">
        <NuxtLink v-for="item in radarDetails.filter(item => item.slug !== detail!.slug)" :key="item.slug" :to="`/tech-radar/${item.slug}`">{{ item.shortTitle }}</NuxtLink>
      </nav>
    </article>
    </LearningLayout>
    <SiteFooter />
  </main>
</template>
