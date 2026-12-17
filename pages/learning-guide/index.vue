<script setup lang="ts">
import { learningTracks } from '~/data/learning-content'
import { joinKeywords, pageKeywords } from '~/data/seo-content'

useSeoMeta({
  title: '网站开发实战路线：Linux、MySQL、Go、Vue 3 与 Nginx',
  description: '按照网站从搭建到部署的顺序，学习 Linux 环境、MySQL 数据库、Go 后端、Vue 3 前端和 Nginx 上线部署。',
  keywords: joinKeywords(pageKeywords.learningGuide),
  ogTitle: '肥猫网站开发实战路线',
  ogDescription: '围绕一个完整网站逐步学习，每一步都有产出、练习、验收清单和官方文档。',
  ogType: 'website'
})

useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <section class="subpage-hero learning-hero" aria-labelledby="learning-title">
      <div>
        <p class="eyebrow">Build and Deploy a Website</p>
        <h1 id="learning-title">跟着一个网站，从搭建环境做到部署上线</h1>
        <p>不铺开大量语言和框架，只围绕一套小而完整的网站技术栈学习。每一步都接着上一步的成果，最后得到一个真正可访问、可维护的 Web 应用。</p>
        <div class="subpage-hero__actions"><a class="button button--primary" href="#tracks">从第一步开始</a><NuxtLink class="button button--ghost" to="/knowledge/process">查看完整开发流程</NuxtLink></div>
      </div>
      <aside class="subpage-hero__panel"><span>实战技术栈</span><strong>{{ learningTracks.length }} 个连续步骤</strong><p>Linux → MySQL → Go → Vue 3 → Nginx，从服务器基础一直做到域名访问。</p></aside>
    </section>

    <section class="learning-overview" aria-labelledby="choose-title">
      <div><p class="eyebrow">学习方式</p><h2 id="choose-title">始终围绕同一个网站推进</h2></div>
      <div class="learning-rules">
        <article><strong>一个项目</strong><h3>不做零散 Demo</h3><p>从用户、文章或任务管理需求开始，所有练习共同组成一个网站。</p></article>
        <article><strong>一步一产出</strong><h3>能运行再继续</h3><p>每一步都有明确成果和验收条件，没有完成时先定位问题，不急着进入下一项。</p></article>
        <article><strong>先常用后原理</strong><h3>快速建立闭环</h3><p>先掌握完成项目必需的命令和概念，上线后再针对瓶颈深入学习。</p></article>
      </div>
    </section>

    <section id="tracks" class="section tools-section model-groups" aria-labelledby="tracks-title">
      <div class="section__heading"><p class="eyebrow">搭建到部署</p><h2 id="tracks-title">按这 5 步完成第一个网站</h2><p>建议严格按顺序推进。卡片中的时间是快速掌握常用能力的参考，不要求一次学透整套技术。</p></div>
      <div class="learning-track-grid">
        <article v-for="track in learningTracks" :key="track.slug" class="learning-track-card" :data-accent="track.color">
          <div class="learning-track-card__top"><span>{{ track.type }}</span><small>{{ track.duration }}</small></div>
          <h2>{{ track.name }}</h2><p>{{ track.description }}</p>
          <dl><div><dt>适合谁</dt><dd>{{ track.audience }}</dd></div><div><dt>学习阶段</dt><dd>{{ track.stages.length }} 个阶段</dd></div></dl>
          <NuxtLink :to="`/learning-guide/${track.slug}`"><span>查看本阶段详细思路</span><strong>进入第 {{ String(track.order).padStart(2, '0') }} 步 →</strong></NuxtLink>
        </article>
      </div>
    </section>
    <SiteFooter />
  </main>
</template>
