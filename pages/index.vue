<script setup lang="ts">
import { developmentStages } from '~/data/development-process'
import { joinKeywords } from '~/data/seo-content'

const { current, remaining, progress } = useProjects()
onMounted(()=>onNuxtReady(()=>{
 if(location.hash==='#process-map'||developmentStages.some(s=>'#'+s.id===location.hash)){
   location.replace('/knowledge/process'+location.hash)
 }
}))
import {stages} from '~/data/studio'
import {links} from '~/data/navigation'
const goals=links('/build','/knowledge','/tools','/cases','/support','/workspace')
useSeoMeta({
  title: 'AI 建站指南、开发工具与上线指南',
  description: '用十步建站路线记录项目进度，生成需求文档、AGENTS.md 和 Nginx 配置，跟着真实项目完成上线验收。',
  keywords: joinKeywords(['网站开发流程', '软件开发生命周期', '需求分析', '产品设计', '系统架构', '前端开发', '后端开发', '数据库设计', '软件测试', '网站部署', 'DevOps']),
  ogTitle: '从想法到上线的网站开发全流程 · 肥猫开发指南',
  ogDescription: '需求、设计、架构、开发、测试、发布与运营，一条路线理解软件如何完整落地。',
  ogType: 'website',
  ogImage: '/images/launch.svg',
  twitterCard: 'summary_large_image'
})
useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <div class="fm">
      <section id="top" class="fm-hero">
        <div>
          <div class="fm-label">肥猫建站指南</div>
          <h1>从一个想法，<br>到一个<span>上线的网站。</span></h1>
          <p>跟着十步路线，用 AI 整理需求、开发页面、部署服务。<br>每一步都有示例和验收标准。</p>
          <div class="fm-row">
            <NuxtLink class="fm-btn" :to="current ? '/workspace' : '/build/create'">{{ current ? '继续我的项目' : '开始我的项目' }} →</NuxtLink>
            <NuxtLink class="fm-btn alt" to="/tools">浏览开发工具</NuxtLink>
          </div>
          <SiteSearch/>
          <NuxtLink v-if="current" to="/workspace" class="fm-resume">{{ current.name }} · {{ progress }}% · {{ remaining[0]?.name || '已完成' }} →</NuxtLink>
        </div>
        <img src="/images/launch.svg" fetchpriority="high" width="560" height="420" alt="肥猫在笔记本电脑前发射一枚小火箭">
      </section>
      <section class="fm-block">
        <h2>你想做什么？</h2>
        <div class="v-goals">
          <NuxtLink v-for="(d,i) in goals" :key="d.path" class="fm-card" :to="d.path" @click="trackUsage('home'+d.path)">
            <small>{{ d.title }} ↗</small>
            <h3>{{ ['开发一个网站','学习编程','生成文档和配置','看看真实项目','解决技术问题','继续之前的项目'][i] }}</h3>
            <p>{{ d.text }}</p>
          </NuxtLink>
        </div>
      </section>
      <section class="fm-block">
        <div class="fm-head"><h2>十步建站路线</h2><NuxtLink to="/build">建站指南 →</NuxtLink></div>
        <div class="v-steps"><NuxtLink v-for="(s,i) in stages" :key="s.id" :to="'/build/'+s.id"><small>{{ String(i+1).padStart(2,'0') }}</small>{{ s.name }}</NuxtLink></div>
        <div class="fm-row"><NuxtLink class="fm-link" to="/build/create?from=test">已有代码，从本地验收开始 →</NuxtLink><NuxtLink class="fm-link" to="/build/create?from=deploy">已有服务器，从部署开始 →</NuxtLink></div>
      </section>
      <section class="fm-block"><div class="fm-head"><h2>常用开发工具</h2><NuxtLink to="/tools">全部工具 →</NuxtLink></div><ToolLinks /></section>
      <section class="fm-block">
        <div class="fm-head"><h2>真实项目案例</h2><NuxtLink to="/cases">全部案例 →</NuxtLink></div>
        <CaseLinks />
      </section>
      <section class="fm-block fm-head">
        <h2>推荐学习</h2><div class="fm-row">
          <NuxtLink v-for="d in links('/learning-guide/linux','/learning-guide/go','/learning-guide/vue3','/articles','/knowledge')" :key="d.path" :to="d.path">{{ d.title }} →</NuxtLink>
        </div>
      </section>
      <section class="fm-block fm-head"><h2>开发过程中遇到了问题？</h2><div class="fm-row"><NuxtLink to="/support/new" class="fm-btn">免费提交问题</NuxtLink><NuxtLink to="/support/tickets" class="fm-btn alt">查询我的工单</NuxtLink></div></section>
    </div>
    <SiteFooter />
  </main>
</template>
