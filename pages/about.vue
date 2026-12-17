<script setup lang="ts">
type TimelineItem = { year: string; title: string; text: string }
const { t, tm } = useI18n()
const timeline = computed(() => tm('timeline') as unknown as TimelineItem[])
useSeoMeta({ title: '关于肥猫', description: () => t('about.text'), ogType: 'profile' })
useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>
<template><main id="main-content" class="site-shell subpage-shell" tabindex="-1"><SiteNav /><section class="subpage-hero"><div><p class="eyebrow">About Fei Mao</p><h1>陪你做完第一个网站</h1><p>我把开发微信小程序《拾光岁笺》、微信小游戏《画里寻物》和本站的过程整理成案例，也把建站时常用的文档、配置和检查表做成了工具。你可以从自己的项目进度开始，边做边核对。</p></div><aside class="subpage-hero__panel"><span>内容原则</span><strong>全局 · 清晰 · 可执行</strong><p>搜索词、项目类型和起始阶段用于站内查询。工具输入与项目备注保存在本机。技术支持只发送你预览并确认的工单信息。</p></aside></section><section class="section timeline-section"><div class="section__heading"><p class="eyebrow">{{ t('timelineSection.eyebrow') }}</p><h2>{{ t('timelineSection.title') }}</h2></div><div class="timeline"><span class="timeline__progress" aria-hidden="true" /><article v-for="item in timeline" :key="item.year" class="timeline__item"><span>{{ item.year }}</span><div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div></article></div></section><SiteFooter /></main></template>
