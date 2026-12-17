<script setup lang="ts">
import { radarDetails } from '~/data/learning-content'
import { joinKeywords, pageKeywords } from '~/data/seo-content'

const groups = ['前端框架', '开发语言', '构建工具', '全栈框架', 'Web 平台'].map(name => ({
  name,
  items: radarDetails.filter(item => item.category === name)
})).filter(group => group.items.length)

useSeoMeta({
  title: '软件开发技术知识地图：语言、框架、工具与平台',
  description: '面向学习者的软件开发技术知识地图，说明语言、框架、构建工具、全栈方案与 Web 平台解决什么问题，以及怎样开始。',
  keywords: joinKeywords(pageKeywords.radar),
  ogTitle: '肥猫开发技术知识地图',
  ogDescription: '不只列技术趋势，还提供白话解释、学习前提、最小示例和官方资料。',
  ogType: 'website'
})

useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <section class="subpage-hero" aria-labelledby="radar-title">
      <div>
        <p class="eyebrow">Development Knowledge Map</p>
        <h1 id="radar-title">理解软件开发中的技术选择</h1>
        <p>从“它解决什么问题”开始判断技术价值。专题逐步覆盖编程语言、前后端框架、数据库、构建工具、平台能力与基础设施。</p>
        <div class="subpage-hero__actions">
          <NuxtLink class="button button--primary" to="/knowledge/process">查看开发全流程</NuxtLink>
          <a class="button button--ghost" href="#radar-list">浏览技术列表</a>
        </div>
      </div>
      <aside class="subpage-hero__panel">
        <span>阅读方式</span>
        <strong>先理解，再动手</strong>
        <p>建议先看白话解释和前置知识，再运行最小示例，最后用检查清单确认是否真正掌握。</p>
      </aside>
    </section>

    <section id="radar-list" class="section tools-section model-groups" aria-label="软件开发技术专题列表">
      <section v-for="group in groups" :key="group.name" class="model-group" :aria-labelledby="`radar-${group.name}`">
        <div class="model-group__heading">
          <h2 :id="`radar-${group.name}`">{{ group.name }}</h2>
          <p>{{ group.items.length }} 个学习专题，按是否适合当前项目和个人阶段判断，不需要一次全部掌握。</p>
        </div>
        <div class="tools-grid">
          <article v-for="item in group.items" :key="item.slug" class="tool-card radar-learning-card" data-accent="blue">
            <div class="tool-card__top">
              <span>{{ item.status }}</span>
              <small>{{ item.shortTitle }}</small>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.summary }}</p>
            <ul><li v-for="tag in item.tags" :key="tag">{{ tag }}</li></ul>
            <NuxtLink :to="`/tech-radar/${item.slug}`">
              <span>白话解释 · 示例 · 文档</span><strong>查看详情 →</strong>
            </NuxtLink>
          </article>
        </div>
      </section>
    </section>
    <SiteFooter />
  </main>
</template>
