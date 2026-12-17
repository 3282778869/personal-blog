export const siteSeo = {
  name: '肥猫开发指南',
  author: '肥猫',
  headline: '从编程语言到网站上线的完整开发指南',
  description: '肥猫开发指南，从需求、产品设计和技术架构，到编程语言、前后端、数据库、测试、部署与持续运维，系统整理软件开发全过程。',
  keywords: [
    '软件开发',
    '网站开发流程',
    '编程学习路线',
    '产品设计',
    '后端开发',
    '数据库设计',
    '软件测试',
    'DevOps',
    '前端开发',
    'Vue 3',
    'TypeScript',
    'Nuxt 3',
    'JavaScript',
    '前端性能优化',
    '前端工程化',
    '移动端适配',
    'Web 开发'
  ]
}

export const pageKeywords = {
  home: siteSeo.keywords,
  projects: ['前端项目经验', 'Vue 3 项目', 'TypeScript 项目', 'Nuxt SSR', 'Electron 开发', '前端工程实践', '前端工程师作品集'],
  tools: ['在线开发工具', '前端开发工具', '运维工具', '在线 Ping', 'WHOIS 查询', 'JSON 格式化', '正则表达式测试', '时间戳转换', 'SSL 检测'],
  aiModels: ['AI 模型', '大语言模型', 'ChatGPT', 'Claude', 'Gemini', 'DeepSeek', 'AI 绘画', 'AI 视频生成', 'AI 编程工具'],
  learningGuide: ['网站开发教程', '网站搭建到部署', 'Linux 教程', 'MySQL 教程', 'Go 教程', 'Vue 3 教程', 'Nginx 教程', 'Web 开发实战'],
  radar: ['软件开发技术', '技术知识地图', '编程语言', 'Vue 3.5', 'Vite 7', 'React 19', 'TypeScript', '全栈框架', 'Web 平台']
}

export const postKeywords: Record<string, string[]> = {
  'go-publication-visibility': ['定时发布', '内容 API', 'Nuxt SSR', 'Sitemap'],
  'go-synctest-deadline': ['testing/synctest', 'Go 并发测试', 'context 超时'],
  'first-screen-priority': ['首屏优化', '首屏性能优化', 'LCP 优化', 'Web 性能优化', '页面加载速度', '关键资源优先级'],
  'scroll-storytelling': ['滚动动画', '网页滚动动画', 'GSAP ScrollTrigger', '前端动效', 'IntersectionObserver', 'prefers-reduced-motion'],
  'mobile-thumb-design': ['移动端适配', '移动端 UI 设计', '触控目标', '响应式设计', '手机网页适配', '移动端导航'],
  'component-boundaries': ['Vue 组件设计', '前端组件化', '组件拆分', '组件边界', 'Vue 3 组件', '前端架构'],
  'token-refresh-queue': ['Token 刷新', 'Axios 401', '请求队列', 'JWT 过期刷新', 'Axios 拦截器', '前端登录鉴权'],
  'nuxt-ssr-data': ['Nuxt SSR', 'Nuxt 3 数据请求', 'useAsyncData', '服务端渲染', 'Nuxt 水合错误', 'SSR 数据获取'],
  'javascript-event-loop': ['JavaScript 事件循环', '宏任务微任务', 'Promise 执行顺序', 'setTimeout', 'JavaScript 异步', 'Event Loop'],
  'vue-reactivity': ['Vue 3 响应式原理', 'Vue ref', 'Vue reactive', 'Vue computed', '依赖收集', 'Proxy 响应式'],
  'flex-grid-layout': ['Flex 布局', 'Grid 布局', 'Flex 和 Grid 区别', 'CSS 响应式布局', 'CSS Grid', 'Flexbox'],
  'http-cache': ['浏览器缓存', 'HTTP 缓存', '强缓存协商缓存', 'Cache-Control', 'ETag', '前端缓存策略'],
  'web-performance-basics': ['前端性能优化', 'Web 性能优化', 'Lighthouse', 'Core Web Vitals', '页面加载优化', 'JavaScript 性能'],
  'git-team-workflow': ['Git 团队协作', 'Git 工作流', 'Git 分支管理', 'Git 冲突解决', '代码提交规范', '前端工程协作']
}

export const skillKeywords: Record<string, string[]> = {
  'first-screen': ['首屏设计', '首屏优化', 'LCP 优化', '页面加载性能', 'Web 性能'],
  'component-design': ['前端组件化', 'Vue 组件设计', '组件拆分', 'TypeScript 组件', '前端架构'],
  'type-safety': ['TypeScript 类型安全', '前端类型设计', 'TypeScript 实践', '接口类型', '联合类型'],
  'motion-design': ['前端动效设计', 'GSAP 动画', '网页交互动效', '滚动动画', '减少动态'],
  engineering: ['前端工程化', '构建工具', '前端项目架构', 'CI/CD', '前端部署'],
  'experience-quality': ['前端 SEO', 'Web 可访问性', '响应式设计', '移动端适配', '用户体验优化']
}

export function joinKeywords(keywords: string[]) {
  return [...new Set(keywords)].join(',')
}
