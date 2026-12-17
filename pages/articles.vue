<script setup lang="ts">
import { getPostCategory, posts as source } from '~/data/portfolio-content'
import { joinKeywords, siteSeo } from '~/data/seo-content'

const route=useRoute()
const router=useRouter()
const posts = source.map(post => ({ ...post, category: getPostCategory(post.slug) }))
const categories = ['全部', ...new Set(posts.map(post => post.category))]
const activeCategory=computed({
  get:()=>categories.find(c=>c===route.query.category)||'全部',
  set:category=>{router.push({path:'/articles',query:category==='全部'?{}:{category}})}
})
const filteredPosts = computed(() => activeCategory.value === '全部' ? posts : posts.filter(post => post.category === activeCategory.value))

useSeoMeta({ title: '软件开发问题与工程实践', description: '从编程基础、界面体验、系统协作到工程交付，分析真实开发问题的原因、方案与边界。', keywords: joinKeywords([...siteSeo.keywords, '开发文章', '工程实践']), ogType: 'website' })
useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template><main id="main-content" class="site-shell subpage-shell" tabindex="-1"><SiteNav /><section class="subpage-hero"><div><p class="eyebrow">Development Articles</p><h1>软件开发问题与工程实践</h1><p>不局限于某一种语言或岗位，从真实问题出发，说明现象、原理、解决方案和容易忽略的边界。</p></div><aside class="subpage-hero__panel"><span>内容结构</span><strong>问题 → 原因 → 解法</strong><p>覆盖编程基础、前后端协作、性能体验、工程质量与团队交付。</p></aside></section><section class="section tools-section"><div class="post-filters" aria-label="文章分类"><button v-for="category in categories" :key="category" type="button" :class="{ 'is-active': activeCategory === category }" :aria-pressed="activeCategory === category" @click="activeCategory = category">{{ category }}</button></div><div class="post-grid"><article v-for="post in filteredPosts" :key="post.slug" class="post-card"><div class="post-card__meta"><span>{{ post.category }}</span><time>{{ post.date }}</time></div><h2>{{ post.title }}</h2><p>{{ post.description }}</p><div class="post-card__footer"><NuxtLink :to="`/posts/${post.slug}`">阅读全文</NuxtLink></div></article></div></section><SiteFooter /></main></template>
