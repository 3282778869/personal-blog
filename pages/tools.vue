<script setup lang="ts">
const tools = [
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
    title: 'JSON 在线解析',
    description: '格式化、校验和查看 JSON 数据结构，适合接口联调、日志排查以及快速定位字段层级和语法错误。',
    href: 'https://www.json.cn/',
    displayUrl: 'json.cn',
    accent: 'green',
    features: ['格式化', '语法校验', '结构查看']
  },
  {
    category: '开发调试',
    title: '正则表达式测试',
    description: '实时测试正则表达式、匹配结果和捕获分组，并提供不同语言模式，适合表单校验和文本处理规则调试。',
    href: 'https://regex101.com/',
    displayUrl: 'regex101.com',
    accent: 'purple',
    features: ['实时匹配', '捕获分组', '规则解释']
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
    category: '前端兼容',
    title: 'Can I Use',
    description: '查询 HTML、CSS 和 Web API 在主流浏览器中的支持情况，帮助确定功能基线、降级方案与兼容范围。',
    href: 'https://caniuse.com/',
    displayUrl: 'caniuse.com',
    accent: 'blue',
    features: ['浏览器支持', 'Web API', '兼容基线']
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

useSeoMeta({
  title: '前端与运维实用工具',
  description: '整理网络检测、域名查询等日常开发与运维工具。'
})

useHead({ titleTemplate: '%s · 肥猫 · 前端工程师' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <section class="subpage-hero tools-hero" aria-labelledby="tools-title">
      <div>
        <p class="eyebrow">实用工具</p>
        <h1 id="tools-title">开发与运维常用入口</h1>
        <p>把网络检测、域名信息查询等高频工具集中在一个页面，减少重复搜索，快速进入可信的公开服务。</p>
      </div>
      <aside class="subpage-hero__panel">
        <span>收录原则</span>
        <strong>公开 · 实用 · 可验证</strong>
        <p>工具链接直接指向服务提供方，本站不收集查询内容，也不代理检测结果。</p>
      </aside>
    </section>

    <section class="section tools-section" aria-labelledby="tools-list-title">
      <div class="section__heading">
        <p class="eyebrow">工具列表</p>
        <h2 id="tools-list-title">快速开始</h2>
        <p>选择工具后将在新窗口打开，请根据目标服务的隐私规则使用。</p>
      </div>
      <div class="tools-grid">
        <article v-for="tool in tools" :key="tool.title" class="tool-card" :data-accent="tool.accent">
          <div class="tool-card__top">
            <span>{{ tool.category }}</span>
            <small>外部工具</small>
          </div>
          <h2>{{ tool.title }}</h2>
          <p>{{ tool.description }}</p>
          <ul>
            <li v-for="feature in tool.features" :key="feature">{{ feature }}</li>
          </ul>
          <a :href="tool.href" target="_blank" rel="noreferrer">
            <span>{{ tool.displayUrl }}</span>
            <strong>打开工具 ↗</strong>
          </a>
        </article>
      </div>
    </section>
    <SiteFooter />
  </main>
</template>
