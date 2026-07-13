<script setup lang="ts">
import { getPost, getPostCategory, posts } from '~/data/portfolio-content'
import { guides } from '~/data/beginner-content'
import { problemSolutions } from '~/data/problem-solutions'

const route = useRoute()
const post = computed(() => getPost(String(route.params.slug)))
const guide = computed(() => guides[String(route.params.slug)])
const problem = computed(() => problemSolutions[String(route.params.slug)])
if (!post.value) throw createError({ statusCode: 404, statusMessage: '内容不存在' })

useSeoMeta({ title: () => post.value!.title, description: () => post.value!.description })
useHead({ titleTemplate: '%s · 肥猫 · 前端工程师' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <article v-if="post" class="content-detail article-detail">
      <header class="content-detail__hero">
        <NuxtLink class="content-detail__back" to="/#posts">← 返回内容列表</NuxtLink>
        <div class="article-detail__meta"><span>{{ getPostCategory(post.slug) }}</span><time>{{ post.date }}</time></div>
        <h1>{{ post.title }}</h1>
        <p>{{ post.lead }}</p>
      </header>
      <section v-if="guide" class="beginner-guide">
        <div><p class="eyebrow">先用白话理解</p><h2>这篇内容在讲什么？</h2><p>{{ guide.plain }}</p></div>
        <aside><strong>生活化场景</strong><p>{{ guide.scenario }}</p></aside>
      </section>
      <section v-if="problem" class="problem-solution">
        <div class="problem-solution__question"><span>问题</span><h2>{{ problem.question }}</h2><p>{{ problem.cause }}</p></div>
        <div class="problem-solution__answer"><span>解决方案</span><ol><li v-for="item in problem.solution" :key="item">{{ item }}</li></ol></div>
        <div v-if="problem.code" class="code-example"><div><strong>{{ problem.codeLabel }}</strong><span>示例代码</span></div><pre><code>{{ problem.code }}</code></pre></div>
      </section>
      <section v-for="(section, index) in post.sections" :key="section.title" class="content-detail__section article-section">
        <span class="article-section__number">{{ String(index + 1).padStart(2, '0') }}</span>
        <div>
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
          <ul v-if="section.points"><li v-for="point in section.points" :key="point">{{ point }}</li></ul>
        </div>
      </section>
      <section class="article-conclusion">
        <p class="eyebrow">结语</p><h2>判断最终要回到真实体验</h2>
        <p>技术方案没有脱离场景的标准答案。把用户任务、业务边界、开发成本和长期维护放在一起评估，才有可能做出稳定、清晰且经得起变化的页面。</p>
      </section>
      <section v-if="guide" class="content-detail__section beginner-actions">
        <div><h2>照着做的步骤</h2><ol><li v-for="step in guide.steps" :key="step">{{ step }}</li></ol></div>
        <div><h2>容易踩的坑</h2><ul><li v-for="item in guide.pitfalls" :key="item">{{ item }}</li></ul></div>
      </section>
      <section v-if="guide" class="beginner-terms"><h2>术语不用怕</h2><ul><li v-for="term in guide.terms" :key="term">{{ term }}</li></ul></section>
      <nav class="detail-related" aria-label="其他内容">
        <NuxtLink v-for="item in posts.filter(item => item.slug !== post!.slug)" :key="item.slug" :to="`/posts/${item.slug}`">{{ item.title }}</NuxtLink>
      </nav>
    </article>
    <SiteFooter />
  </main>
</template>
