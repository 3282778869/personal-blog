<script setup lang="ts">
import { joinKeywords, pageKeywords } from '~/data/seo-content'

type LabItem = { label: string; title: string; text: string; accent: string }

const { t, tm } = useI18n()
const principles = computed(() => tm('lab.items') as unknown as LabItem[])
const principleImages = [
  '/images/principle-breakdown.svg',
  '/images/principle-restraint.svg',
  '/images/principle-delivery.svg'
]

const copy = {
    eyebrow: '项目实践', title: '产品、系统与真实工程判断',
    description: '整理桌面运维、用户平台、DNS 控制台与 SSR 官网中的真实前端实践，重点不是罗列名词，而是说清做过什么、如何落地。',
    panelLabel: '主要范围', panelValue: 'Web + Desktop', panelText: '以 Vue 3、TypeScript 为主线，延伸到 Electron、Nuxt SSR、权限、支付与域名业务。',
    methodEyebrow: '工作方法', methodTitle: '项目如何被稳定交付',
    methodDescription: '稳定交付不是把页面写完，而是从需求进入项目的第一天就明确目标、状态与边界。先把复杂业务拆成可验证的信息结构和交互流程，再建立组件、数据与接口约定；开发过程中持续处理异常、权限、加载和空状态，最后通过多端检查、性能验证和上线复盘，把一次实现沉淀为下一次可以复用的工程能力。',
    deliveryTitle: '从界面开发到正式上线',
    deliveryText: '工作不只停留在页面还原，也涵盖数据流、组件复用、鉴权、错误处理、性能、响应式与跨平台打包。', deliveryCta: '查看技术雷达'
  }

useSeoMeta({
  title: '前端项目经验：Vue 3、TypeScript、Nuxt SSR 与 Electron',
  description: copy.description,
  keywords: joinKeywords(pageKeywords.projects),
  ogTitle: copy.title,
  ogDescription: copy.description,
  ogType: 'website'
})
useHead({ titleTemplate: () => `%s · ${t('seo.siteName')}` })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <section class="subpage-hero projects-hero" aria-labelledby="projects-title">
      <div>
        <p class="eyebrow">{{ copy.eyebrow }}</p>
        <h1 id="projects-title">{{ copy.title }}</h1>
        <p>{{ copy.description }}</p>
      </div>
      <aside class="subpage-hero__panel">
        <span>{{ copy.panelLabel }}</span>
        <strong>{{ copy.panelValue }}</strong>
        <p>{{ copy.panelText }}</p>
      </aside>
    </section>

    <ExperienceSection />

    <section class="section project-method" aria-labelledby="method-title">
      <div class="project-method__header">
        <div class="section__heading">
          <p class="eyebrow">{{ copy.methodEyebrow }}</p>
          <h2 id="method-title">{{ copy.methodTitle }}</h2>
          <p>{{ copy.methodDescription }}</p>
        </div>
        <figure class="project-method__visual">
          <img src="/images/delivery-workflow.svg" width="760" height="420" alt="需求拆解、方案设计、组件实施到验证上线的项目交付流程">
        </figure>
      </div>
      <div class="lab-grid">
        <article v-for="(item, index) in principles" :key="item.title" class="lab-card" :data-accent="item.accent">
          <figure class="lab-card__visual" aria-hidden="true">
            <img
              :src="principleImages[index]"
              width="320"
              height="220"
              alt=""
            >
          </figure>
          <span>{{ item.label }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section class="project-delivery" aria-labelledby="delivery-title">
      <div>
        <p class="eyebrow">项目交付</p>
        <h2 id="delivery-title">{{ copy.deliveryTitle }}</h2>
        <p>{{ copy.deliveryText }}</p>
      </div>
      <NuxtLink class="button button--primary" to="/tools">查看实用工具</NuxtLink>
    </section>
    <SiteFooter />
  </main>
</template>
