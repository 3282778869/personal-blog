<script setup lang="ts">
import { joinKeywords, pageKeywords } from '~/data/seo-content'

const tools = [
  {
    category: '数据处理', title: 'JSON 在线解析', href: 'https://www.json.cn/', displayUrl: 'json.cn', accent: 'blue',
    description: '格式化、校验和查看 JSON 数据结构，适合接口联调、日志排查与快速定位语法错误。',
    features: ['格式化', '语法校验', '结构查看']
  },
  {
    category: '开发调试', title: '正则表达式测试', href: 'https://regex101.com/', displayUrl: 'regex101.com', accent: 'purple',
    description: '实时测试正则表达式、匹配结果和捕获分组，并提供规则解释与多种语言模式。',
    features: ['实时匹配', '捕获分组', '规则解释']
  },
  {
    category: '前端兼容', title: 'Can I Use', href: 'https://caniuse.com/', displayUrl: 'caniuse.com', accent: 'yellow',
    description: '查询 HTML、CSS 和 Web API 的浏览器支持情况，用于确定功能基线和兼容策略。',
    features: ['浏览器支持', 'Web API', '兼容基线']
  },
  {
    category: '性能检测', title: 'PageSpeed Insights', href: 'https://pagespeed.web.dev/', displayUrl: 'pagespeed.web.dev', accent: 'green',
    description: '使用真实用户数据和 Lighthouse 分析网页性能、Core Web Vitals 与可访问性问题。',
    features: ['性能评分', '核心指标', '优化建议']
  },
  {
    category: '接口调试', title: 'Hoppscotch', href: 'https://hoppscotch.io/', displayUrl: 'hoppscotch.io', accent: 'blue',
    description: '在浏览器中发送 HTTP、GraphQL 和 WebSocket 请求，适合快速验证接口与鉴权信息。',
    features: ['HTTP 请求', 'GraphQL', 'WebSocket']
  },
  {
    category: '技术文档', title: 'MDN Web Docs', href: 'https://developer.mozilla.org/zh-CN/', displayUrl: 'developer.mozilla.org', accent: 'purple',
    description: '查询 JavaScript、CSS、HTML 与 Web API 的标准说明、兼容信息和示例代码。',
    features: ['Web 标准', 'API 文档', '代码示例']
  },
  {
    category: '包管理', title: 'npm', href: 'https://www.npmjs.com/', displayUrl: 'npmjs.com', accent: 'orange',
    description: '搜索 JavaScript 与 Node.js 软件包，查看版本、依赖、文档和发布记录。',
    features: ['软件包搜索', '版本记录', '依赖信息']
  },
  {
    category: '图片优化', title: 'Squoosh', href: 'https://squoosh.app/', displayUrl: 'squoosh.app', accent: 'green',
    description: '由浏览器本地完成图片压缩和格式转换，支持 WebP、AVIF 等现代图片格式。',
    features: ['图片压缩', '格式转换', '本地处理']
  },
  {
    category: '安全调试', title: 'JWT.io', href: 'https://jwt.io/', displayUrl: 'jwt.io', accent: 'yellow',
    description: '解析和检查 JSON Web Token 的 Header、Payload 与签名结构，适合鉴权问题排查。',
    features: ['Token 解析', '签名检查', 'JWT 文档']
  },
  {
    category: '代码分享', title: 'CodePen', href: 'https://codepen.io/', displayUrl: 'codepen.io', accent: 'purple',
    description: '快速编写和分享 HTML、CSS、JavaScript 示例，适合复现界面问题和验证交互方案。',
    features: ['在线运行', '前端 Demo', '代码分享']
  },
  {
    category: '网络检测',
    title: 'CE8 在线 Ping',
    description: '从多个运营商和地区节点检测目标 IP 或域名的网络延迟、连通性与响应情况，适合排查访问缓慢、线路差异和节点异常。',
    href: 'https://ce8.com/ping',
    displayUrl: 'ce8.com/ping',
    accent: 'blue',
    features: ['多节点检测', '运营商线路', 'IPv4 / IPv6']
  },
  {
    category: '域名信息',
    title: '阿里云 WHOIS 查询',
    description: '查询域名注册商、注册时间、到期时间、域名状态和 DNS 服务器等公开注册信息，适合域名资产核验与到期风险排查。',
    href: 'https://whois.aliyun.com/',
    displayUrl: 'whois.aliyun.com',
    accent: 'orange',
    features: ['注册信息', '域名状态', '到期时间']
  },
  {
    category: '数据处理',
    title: '时间戳转换',
    description: '在 Unix 时间戳和常用日期时间格式之间快速转换，适合接口数据检查、日志定位和时区问题排查。',
    href: 'https://tool.lu/timestamp/',
    displayUrl: 'tool.lu/timestamp',
    accent: 'yellow',
    features: ['时间转换', '秒与毫秒', '日期格式']
  },
  {
    category: '安全检测',
    title: 'SSL Labs 证书检测',
    description: '检测公开网站的 HTTPS 证书、协议支持和服务器安全配置，适合排查证书链、TLS 版本和配置风险。',
    href: 'https://www.ssllabs.com/ssltest/',
    displayUrl: 'ssllabs.com/ssltest',
    accent: 'orange',
    features: ['HTTPS', '证书链', 'TLS 配置']
  },
  {
    category: '网络信息',
    title: 'IP 信息查询',
    description: '查看公开 IP 的运营商、网络编号和大致地区信息，适合辅助分析出口网络、访问来源和线路差异。',
    href: 'https://ipinfo.io/',
    displayUrl: 'ipinfo.io',
    accent: 'green',
    features: ['IP 归属', '运营商', '网络信息']
  }
]

const toolGroups = [
  {
    name: '开发与数据处理',
    description: '接口联调、数据格式化、文档查询、包搜索与代码复现。',
    categories: ['数据处理', '开发调试', '接口调试', '技术文档', '包管理', '代码分享']
  },
  {
    name: '前端质量与资源',
    description: '浏览器兼容、页面性能、时间转换和图片资源优化。',
    categories: ['前端兼容', '性能检测', '图片优化']
  },
  {
    name: '网络与域名',
    description: '网络连通性、IP 信息、域名注册信息与线路排查。',
    categories: ['网络检测', '网络信息', '域名信息']
  },
  {
    name: '安全与鉴权',
    description: 'Token 解析、HTTPS 证书和 TLS 服务配置检查。',
    categories: ['安全调试', '安全检测']
  }
].map(group => ({
  ...group,
  tools: tools.filter(tool => group.categories.includes(tool.category))
}))

useSeoMeta({
  title: '建站工具箱与开发资源',
  description: '在浏览器内生成需求文档、AGENTS.md、Nginx 配置与上线检查清单，也可查找开发与运维资源。',
  keywords: joinKeywords(pageKeywords.tools),
  ogTitle: '建站工具箱与开发资源',
  ogDescription: '生成项目文档与配置，逐项验收网站。',
  ogType: 'website'
})

useHead({
  titleTemplate: '%s · 肥猫开发指南',
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '建站工具箱与开发资源',
      description: '前端开发与运维常用在线工具导航。',
      inLanguage: 'zh-CN',
      keywords: pageKeywords.tools
    })
  }]
})
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <div class="fm fm-inner">
      <p class="fm-label">开发工具</p>
      <h1>建站工具箱</h1>
      <p>在浏览器中生成文档与配置，内容无需上传。</p>
      <ToolLinks /><NuxtLink class="fm-btn alt" to="/ai-models">AI 模型导航 →</NuxtLink>
    </div>
    <section class="section tools-section" aria-labelledby="tools-list-title">
      <div class="section__heading">
        <p class="eyebrow">工具列表</p>
        <h2 id="tools-list-title">外部工具导航</h2>
        <p>选择工具后将在新窗口打开，请根据目标服务的隐私规则使用。</p>
      </div>
      <div class="model-groups">
        <section v-for="group in toolGroups" :key="group.name" class="model-group" :aria-labelledby="`tool-group-${group.name}`">
          <div class="model-group__heading">
            <h2 :id="`tool-group-${group.name}`">{{ group.name }}</h2>
            <p>{{ group.description }}</p>
          </div>
          <div class="tools-grid">
            <article v-for="tool in group.tools" :key="tool.title" class="tool-card" :data-accent="tool.accent">
              <div class="tool-card__top">
                <span>{{ tool.category }}</span>
                <small>外部工具</small>
              </div>
              <h3>{{ tool.title }}</h3>
              <p>{{ tool.description }}</p>
              <ul>
                <li v-for="feature in tool.features" :key="feature">{{ feature }}</li>
              </ul>
              <a :href="tool.href" target="_blank" rel="noopener noreferrer">
                <span>{{ tool.displayUrl }}</span>
                <strong>打开工具 ↗</strong>
              </a>
            </article>
          </div>
        </section>
      </div>
    </section>
    <SiteFooter />
  </main>
</template>
