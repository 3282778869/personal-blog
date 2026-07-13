<script setup lang="ts">
const content = {
    eyebrow: '项目经历',
    title: '从真实产品里长出来的前端经验',
    intro: '自 2022 年 8 月起从事 Web 前端开发，实际参与桌面工具、用户中心、DNS 控制台与 SSR 产品官网。',
    metrics: [['2022 — 至今', 'Web 前端开发经历'], ['9', '代表性产品项目'], ['Vue 3 + TS', '主要工程技术栈']],
    projects: [
      { category: '桌面应用', name: '小皮终端桌面客户端', stack: 'Electron · Vue 3 · xterm.js', text: '参与 SSH 终端、FTP/SFTP 传输、IPC 服务、断线重连与跨平台打包。', url: 'https://xp.cn/term', address: 'xp.cn/term' },
      {
        category: '服务器管理',
        name: '小皮面板 Web 管理端',
        stack: 'Vue SPA · Arco Design Vue · Element Plus · xterm.js',
        text: '参与服务器面板管理端页面与通用组件建设，围绕登录、管理表单、状态反馈和 Web 终端等交互优化操作路径；组合 Arco Design Vue 与 Element Plus 承载不同业务组件，并使用 xterm.js 提供浏览器终端能力。公开演示站采用单页应用入口和带内容哈希的前端构建资源。',
        url: 'https://xp.cn/panel', address: 'xp.cn/panel'
      },
      { category: '用户平台', name: '小皮用户中心', stack: 'Vue 3 · Pinia · 支付流程', text: '覆盖登录注册、订单支付、发票、工单、授权、域名搜索与购物车。', url: 'https://user.xp.cn', address: 'user.xp.cn' },
      { category: '用户平台', name: 'DNSLA 用户控制台', stack: 'Vue 3 · Vuex · ECharts', text: '参与 DNS、域名、SSL、财务和账号安全，实现动态路由、权限与 Token 刷新。', url: 'https://console.dns.la', address: 'console.dns.la' },
      { category: '后台管理', name: 'DNS.LA 后台管理', stack: 'Vue 3 · TypeScript · 权限管理', text: '围绕域名与 DNS 业务建设后台页面，处理列表筛选、复杂表单、权限菜单、状态流转和接口错误反馈。', address: '内网地址' },
      { category: '后台管理', name: '小皮用户中心后台管理', stack: 'Vue 3 · Pinia · 业务组件', text: '面向用户、订单、工单、授权等业务提供管理界面，沉淀分页、弹窗、表单校验和通用状态组件。', address: '内网地址' },
      { category: '官网与业务平台', name: 'DNSLA 产品官网', stack: 'Nuxt 3 · SSR · SEO', text: '负责产品页、域名搜索、SSL、套餐、API 文档与适配 SSR 的数据请求。', url: 'https://dns.la', address: 'dns.la' },
      {
        category: '官网与业务平台',
        name: '小皮面板产品官网',
        stack: 'HTML5 · jQuery 3.7.1 · 响应式布局 · SEO',
        text: '参与小皮面板产品展示与转化页面建设，围绕 Linux/Windows 服务器面板、网站环境、数据库、Docker、文件管理、安全防护、应用商店和运行监控组织内容；完善移动端导航、产品下载、Demo 入口和 SEO 元信息，让复杂运维能力更容易被理解和访问。',
        url: 'https://xp.cn', address: 'xp.cn'
      },
      {
        category: '官网与业务平台',
        name: 'CE8.COM 网络检测平台',
        stack: 'Nuxt 3 · Vue 3 · Pinia · Element Plus · SSR',
        text: '参与网站测速、在线 Ping、TCPing、DNS 查询和路由追踪等工具页面建设，支持 IPv4/IPv6、运营商与云厂商节点筛选、检测历史和实时结果展示；结合 Nuxt 服务端渲染与页面 SEO 元信息，兼顾工具可用性、首屏内容和搜索收录。',
        url: 'https://ce8.com', address: 'ce8.com'
      }
    ]
  }

function getProjectPriority(name: string) {
  if (name.includes('DNSLA') || name.includes('DNS.LA')) return 1
  if (name.includes('小皮')) return 2
  if (name.includes('CE8')) return 3
  return 4
}

const orderedProjects = computed(() => [...content.projects].sort((a, b) => getProjectPriority(a.name) - getProjectPriority(b.name)))

const featuredNames = new Set([
  'DNSLA 用户控制台',
  '小皮面板 Web 管理端',
  '小皮面板产品官网',
  'DNSLA 产品官网',
  'CE8.COM 网络检测平台'
])

const featuredProjects = computed(() => orderedProjects.value.filter((project) => featuredNames.has(project.name)))
const otherProjects = computed(() => orderedProjects.value.filter((project) => !featuredNames.has(project.name)))
</script>

<template>
  <section id="experience" class="section experience-section" aria-labelledby="experience-title">
    <div class="experience-section__intro" data-reveal>
      <p class="eyebrow">{{ content.eyebrow }}</p>
      <h2 id="experience-title">{{ content.title }}</h2>
      <p>{{ content.intro }}</p>
      <dl class="experience-metrics">
        <div v-for="metric in content.metrics" :key="metric[1]">
          <dt>{{ metric[0] }}</dt>
          <dd>{{ metric[1] }}</dd>
        </div>
      </dl>
    </div>
    <div class="experience-list">
      <section class="experience-group" aria-labelledby="featured-projects-title">
        <div class="experience-group__heading">
          <h3 id="featured-projects-title">重点项目</h3>
          <span>{{ featuredProjects.length }} 个项目</span>
        </div>
        <article v-for="(project, index) in featuredProjects" :key="project.name" class="experience-card" data-reveal>
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <div>
            <small>{{ project.category }}</small>
            <h4>{{ project.name }}</h4>
            <strong>{{ project.stack }}</strong>
            <a v-if="project.url" class="experience-card__address" :href="project.url" target="_blank" rel="noreferrer">{{ project.address }} ↗</a>
            <span v-else class="experience-card__address is-private">{{ project.address }}</span>
            <p>{{ project.text }}</p>
          </div>
        </article>
      </section>

      <details class="experience-more">
        <summary>
          <span>查看更多项目</span>
          <small>其余 {{ content.projects.length - featuredProjects.length }} 个项目</small>
        </summary>
        <div class="experience-more__content">
          <section class="experience-group" aria-labelledby="other-projects-title">
            <div class="experience-group__heading">
              <h3 id="other-projects-title">其他项目</h3>
              <span>{{ otherProjects.length }} 个项目</span>
            </div>
            <article v-for="(project, index) in otherProjects" :key="project.name" class="experience-card">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <small>{{ project.category }}</small>
                <h4>{{ project.name }}</h4>
                <strong>{{ project.stack }}</strong>
                <a v-if="project.url" class="experience-card__address" :href="project.url" target="_blank" rel="noreferrer">{{ project.address }} ↗</a>
                <span v-else class="experience-card__address is-private">{{ project.address }}</span>
                <p>{{ project.text }}</p>
              </div>
            </article>
          </section>
        </div>
      </details>
    </div>
  </section>
</template>
