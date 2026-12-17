export type OfficialResource = {
  label: string
  href: string
  note: string
}

export type RadarDetail = {
  slug: string
  title: string
  shortTitle: string
  status: '建议学习' | '可以尝试' | '持续关注'
  category: string
  summary: string
  beginnerSummary: string
  whyItMatters: string[]
  prerequisites: string[]
  concepts: Array<{ title: string; text: string }>
  exampleTitle: string
  exampleCode: string
  exampleNote: string
  pitfalls: string[]
  checklist: string[]
  resources: OfficialResource[]
  tags: string[]
}

export const radarDetails: RadarDetail[] = [
  {
    slug: 'vite-7',
    title: 'Vite 7 与现代前端构建基线',
    shortTitle: 'Vite 7',
    status: '建议学习',
    category: '构建工具',
    summary: '理解 Vite 如何利用原生 ESM 提供快速开发服务器，并通过生产构建生成可部署资源。',
    beginnerSummary: '写前端项目时，你需要一个工具帮你启动本地页面、处理模块、编译代码和打包资源。Vite 就是负责这部分工作的构建工具。',
    whyItMatters: ['Vue、React 等现代项目普遍使用 Vite 或相似工具。', '理解开发服务器与生产构建的差异，排查资源路径和环境变量问题会更容易。', '现代浏览器基线更明确后，可以减少不必要的旧语法转换和兼容代码。'],
    prerequisites: ['会使用 npm 安装依赖和运行 scripts', '了解 JavaScript 模块的 import 与 export', '知道浏览器和 Node.js 是两个不同运行环境'],
    concepts: [
      { title: '开发服务器', text: '开发阶段按需提供模块，并通过热更新快速反映代码变化，不需要每次都完整打包。' },
      { title: '生产构建', text: '发布前会压缩代码、拆分资源并生成稳定文件，目标是让浏览器更快加载。' },
      { title: '浏览器基线', text: '构建目标决定最终代码需要兼容哪些浏览器。目标越现代，通常转换越少，但必须符合用户环境。' }
    ],
    exampleTitle: '创建并运行一个 Vite 项目',
    exampleCode: `npm create vite@latest my-app
cd my-app
npm install
npm run dev
npm run build`,
    exampleNote: '`dev` 用于本地开发，`build` 用于生成发布文件。不要直接把开发服务器当成生产部署方案。',
    pitfalls: ['把 Vite 当成前端框架，它实际上主要负责开发与构建。', '在客户端代码中使用只属于 Node.js 的模块。', '没有区分开发环境变量和可暴露到浏览器的变量。'],
    checklist: ['能解释 npm run dev 与 npm run build 的区别', '能找到 vite.config.ts 并理解常见配置入口', '能定位静态资源路径和环境变量问题'],
    resources: [
      { label: 'Vite 官方指南', href: 'https://vite.dev/guide/', note: '从项目创建、功能说明和生产构建开始阅读。' },
      { label: 'Vite 7 发布说明', href: 'https://vite.dev/blog/announcing-vite7', note: '了解版本变化与现代浏览器基线。' }
    ],
    tags: ['Vite', 'Build', 'ESM']
  },
  {
    slug: 'vue-3-5',
    title: 'Vue 3.5 与组合式 API 实践',
    shortTitle: 'Vue 3.5',
    status: '建议学习',
    category: '前端框架',
    summary: '从响应式状态、组件和组合式 API 入手，理解 Vue 如何组织交互页面。',
    beginnerSummary: 'Vue 帮你把页面拆成组件，并让数据变化自动更新界面。你主要描述“数据是什么”和“页面怎样显示”，Vue 负责把两者连接起来。',
    whyItMatters: ['组件化能降低大型页面的维护成本。', '响应式系统让状态和界面保持同步。', '组合式 API 适合按功能组织复杂逻辑，也更容易配合 TypeScript。'],
    prerequisites: ['掌握 HTML、CSS 和 JavaScript 基础', '理解函数、对象、数组和 ES Modules', '知道 DOM 事件与表单输入的基本概念'],
    concepts: [
      { title: '响应式状态', text: 'ref 和 reactive 保存会变化的数据，模板会在依赖数据更新后重新渲染相关部分。' },
      { title: '组件通信', text: '父组件通过 props 传入数据，子组件通过 emit 通知事件，避免组件之间随意修改彼此状态。' },
      { title: '组合式函数', text: '把可复用的状态和逻辑提取为 useXxx 函数，比复制生命周期和监听代码更容易维护。' }
    ],
    exampleTitle: '最小计数器组件',
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button @click="count += 1">点击了 {{ count }} 次</button>
</template>`,
    exampleNote: '模板会自动读取 ref 的值；在脚本中访问或修改时通常使用 count.value。',
    pitfalls: ['一开始就滥用 watch，很多值应该使用 computed 推导。', '子组件直接修改 props，破坏单向数据流。', '把所有状态都放进一个巨大组件，没有按职责拆分。'],
    checklist: ['会使用 ref、computed 和基本生命周期', '会定义 props 和 emits', '能把重复逻辑提取成组合式函数'],
    resources: [
      { label: 'Vue 官方教程', href: 'https://cn.vuejs.org/tutorial/', note: '适合第一次学习 Vue，包含交互式示例。' },
      { label: 'Vue 组合式 API', href: 'https://cn.vuejs.org/guide/extras/composition-api-faq.html', note: '理解组合式 API 的设计目的和使用场景。' },
      { label: 'Vue 3.5 发布说明', href: 'https://blog.vuejs.org/posts/vue-3-5', note: '查看响应式 props 解构等新增能力。' }
    ],
    tags: ['Vue', 'Composition API', 'Reactivity']
  },
  {
    slug: 'react-19',
    title: 'React 19 的组件、状态与 Actions',
    shortTitle: 'React 19',
    status: '可以尝试',
    category: '前端框架',
    summary: '理解 React 的声明式组件模型，以及表单提交、异步更新和 Actions 带来的新工作流。',
    beginnerSummary: 'React 让你用 JavaScript 函数描述界面。状态发生变化时，React 会重新计算应该显示什么，再更新真正需要变化的 DOM。',
    whyItMatters: ['React 生态广泛，很多产品和框架以它为基础。', '函数组件与 Hooks 是理解现代 React 项目的核心。', 'React 19 进一步统一异步提交、错误和乐观更新流程。'],
    prerequisites: ['熟悉 JavaScript 函数、数组方法和解构', '理解 HTML 表单和事件', '了解不可变数据和模块化'],
    concepts: [
      { title: '组件与 JSX', text: '组件是返回界面描述的函数，JSX 让 HTML 风格结构与 JavaScript 表达式组合。' },
      { title: 'State 与 Hook', text: 'useState 保存组件状态，Hook 必须在组件顶层以固定顺序调用。' },
      { title: 'Actions', text: '用于处理异步数据变更和表单提交，让 pending、错误和乐观状态更容易组织。' }
    ],
    exampleTitle: '最小 React 状态示例',
    exampleCode: `import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`,
    exampleNote: '不要直接修改 state；使用 setCount 告诉 React 状态需要更新。',
    pitfalls: ['在条件语句中调用 Hook。', '把可以直接计算的值重复存进 state。', '依赖 useEffect 修补所有数据流，而不是先理清组件边界。'],
    checklist: ['能解释 props 与 state 的区别', '会用 useState 处理基础交互', '理解列表 key 和不可变更新'],
    resources: [
      { label: 'React 快速入门', href: 'https://react.dev/learn', note: '官方学习路线，从组件到状态管理。' },
      { label: 'React 19 发布说明', href: 'https://react.dev/blog/2024/12/05/react-19', note: '了解 Actions、表单和新 API。' }
    ],
    tags: ['React', 'Hooks', 'Actions']
  },
  {
    slug: 'typescript-5-9',
    title: 'TypeScript 5.9 与类型安全基础',
    shortTitle: 'TypeScript 5.9',
    status: '建议学习',
    category: '开发语言',
    summary: '在 JavaScript 基础上增加静态类型检查，提前发现字段、参数和状态使用错误。',
    beginnerSummary: 'TypeScript 可以理解为“带类型提示和检查的 JavaScript”。它不会替你运行代码，但能在开发阶段发现很多拼写、字段和参数错误。',
    whyItMatters: ['编辑器可以给出更可靠的补全和重构支持。', '接口数据、组件参数和复杂状态更容易维护。', '类型是团队沟通代码约束的一种方式。'],
    prerequisites: ['先掌握 JavaScript，不建议跳过 JS 直接学 TS', '理解对象、函数、数组和模块', '知道运行时错误与编译期错误的区别'],
    concepts: [
      { title: '类型推断', text: '很多变量不需要手动写类型，TypeScript 会根据初始值推断。' },
      { title: '接口与类型别名', text: '用于描述对象结构、联合状态和函数参数，让数据边界清楚。' },
      { title: '类型收窄', text: '通过 typeof、in 或判断分支，把宽泛类型缩小到当前可以安全使用的类型。' }
    ],
    exampleTitle: '为接口数据定义类型',
    exampleCode: `type User = {
  id: number
  name: string
  role: 'admin' | 'member'
}

function getLabel(user: User) {
  return user.role === 'admin' ? \`管理员：\${user.name}\` : user.name
}`,
    exampleNote: '联合类型限制 role 只能取两个明确值，拼写错误会在开发阶段被发现。',
    pitfalls: ['为了快速通过检查大量使用 any。', '把类型断言 as 当成数据校验。', '设计过度复杂的泛型，反而增加理解成本。'],
    checklist: ['会为对象、数组和函数定义类型', '会使用联合类型和类型收窄', '理解 unknown 比 any 更安全的原因'],
    resources: [
      { label: 'TypeScript 新手手册', href: 'https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html', note: '从 JavaScript 使用者角度理解 TypeScript。' },
      { label: 'TypeScript Handbook', href: 'https://www.typescriptlang.org/docs/handbook/intro.html', note: '系统查询常用类型能力。' },
      { label: 'TypeScript 发布博客', href: 'https://devblogs.microsoft.com/typescript/', note: '了解新版本变化和迁移注意事项。' }
    ],
    tags: ['TypeScript', 'Types', 'Tooling']
  },
  {
    slug: 'web-baseline',
    title: 'Web Platform Baseline 与浏览器兼容',
    shortTitle: 'Web Baseline',
    status: '建议学习',
    category: 'Web 平台',
    summary: '用统一基线判断 HTML、CSS 和 Web API 是否能在主流浏览器中稳定使用。',
    beginnerSummary: '同一段网页代码可能在不同浏览器中表现不同。Baseline 用一个更容易沟通的标准，说明某项 Web 能力是否已经得到主流浏览器广泛支持。',
    whyItMatters: ['帮助团队决定能否直接使用新的 CSS 或 Web API。', '减少凭经验猜测兼容性的情况。', '可以和用户浏览器范围、降级方案一起形成明确技术决策。'],
    prerequisites: ['知道 Chrome、Safari、Firefox 使用不同浏览器引擎', '掌握 HTML、CSS 基础', '了解渐进增强和功能检测的基本想法'],
    concepts: [
      { title: '新可用', text: '某项能力已在主要浏览器的最新版本中支持，但用户覆盖可能还不够广。' },
      { title: '广泛可用', text: '能力已经稳定存在较长时间，更适合作为常规项目基线。' },
      { title: '渐进增强', text: '先提供所有浏览器可用的基础体验，再为支持新能力的环境增加增强效果。' }
    ],
    exampleTitle: '用功能查询提供降级样式',
    exampleCode: `.layout { display: flex; }

@supports (display: grid) {
  .layout { display: grid; grid-template-columns: repeat(3, 1fr); }
}`,
    exampleNote: '基础布局先使用 Flex，支持 Grid 的浏览器再获得增强布局。',
    pitfalls: ['只看自己的 Chrome 能运行就认为所有用户都支持。', '为了极少量旧浏览器牺牲大量现代体验。', '只依赖版本号，不结合真实用户浏览器数据。'],
    checklist: ['会在 MDN 和 Can I Use 查询兼容信息', '能为关键功能准备降级路径', '知道项目支持哪些浏览器及其原因'],
    resources: [
      { label: 'MDN Baseline', href: 'https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility', note: '理解 Baseline 的状态和判断方式。' },
      { label: 'web.dev Baseline', href: 'https://web.dev/baseline', note: '查看 Web 平台基线介绍和实践文章。' },
      { label: 'Can I Use', href: 'https://caniuse.com/', note: '查询具体功能的浏览器支持数据。' }
    ],
    tags: ['Baseline', 'Compatibility', 'MDN']
  },
  {
    slug: 'nuxt-3',
    title: 'Nuxt 3 的 SSR、路由与数据获取',
    shortTitle: 'Nuxt 3',
    status: '建议学习',
    category: '全栈框架',
    summary: '在 Vue 基础上学习文件路由、服务端渲染、数据获取、SEO 和 Nitro 服务能力。',
    beginnerSummary: 'Nuxt 是建立在 Vue 之上的应用框架。它提前约定了路由、数据获取、服务端渲染和项目目录，让你更容易搭建内容站与完整 Web 应用。',
    whyItMatters: ['服务端渲染有利于首屏内容和搜索引擎抓取。', '文件路由、自动导入和数据 API 减少重复配置。', 'Nitro 让同一项目可以包含服务端接口和多种部署方式。'],
    prerequisites: ['熟练使用 Vue 组件和组合式 API', '理解客户端与服务端的区别', '了解 HTTP 请求、状态码和基本 SEO'],
    concepts: [
      { title: '文件路由', text: 'pages 目录中的文件会生成 URL，动态参数使用方括号文件名。' },
      { title: 'SSR 与水合', text: '服务端先生成 HTML，浏览器再接管交互；两端初始输出不一致会产生水合问题。' },
      { title: '数据获取', text: 'useAsyncData 和 useFetch 能在 SSR 场景中复用服务端数据，避免客户端重复请求。' }
    ],
    exampleTitle: '在页面中获取服务端数据',
    exampleCode: `<script setup lang="ts">
const { data, error } = await useFetch('/api/posts')
</script>

<template>
  <p v-if="error">加载失败</p>
  <ul v-else><li v-for="post in data" :key="post.id">{{ post.title }}</li></ul>
</template>`,
    exampleNote: '真实项目还需要定义返回类型，并处理加载、空数据和重试状态。',
    pitfalls: ['在服务端执行只存在于浏览器的 window 或 document。', '把所有页面都强制 SSR，却没有评估缓存和服务器成本。', '同时使用多套请求方式导致数据重复获取。'],
    checklist: ['会创建静态和动态页面路由', '理解 useFetch 的服务端执行行为', '能设置基础 SEO 和路由规则'],
    resources: [
      { label: 'Nuxt 入门指南', href: 'https://nuxt.com/docs/getting-started/introduction', note: '理解 Nuxt 的核心能力和项目结构。' },
      { label: 'Nuxt 数据获取', href: 'https://nuxt.com/docs/getting-started/data-fetching', note: '重点阅读 useFetch 与 useAsyncData。' },
      { label: 'Nuxt 渲染模式', href: 'https://nuxt.com/docs/guide/concepts/rendering', note: '理解 SSR、CSR 和混合渲染的差异。' }
    ],
    tags: ['Nuxt', 'SSR', 'Nitro']
  }
]

export function getRadarDetail(slug: string) {
  return radarDetails.find(item => item.slug === slug)
}

export const radarLearningMeta: Record<string, {
  difficulty: string
  duration: string
  suitableFor: string[]
  waitIf: string[]
  practiceTasks: string[]
}> = {
  'vite-7': {
    difficulty: '入门', duration: '3-5 天',
    suitableFor: ['已经会运行 npm 项目，想理解开发服务器和打包过程', '正在学习 Vue 或 React，希望解决资源、环境变量和构建问题', '需要把前端项目部署到静态服务器或 CDN'],
    waitIf: ['还没有学习 JavaScript 模块和 npm 基础', '当前只在编写单文件 HTML/CSS 练习', '还分不清浏览器环境与 Node.js 环境'],
    practiceTasks: ['创建一个 Vite 项目并修改开发端口', '分别观察开发模式和 build 后的文件结构', '添加一个环境变量并确认哪些值会暴露给浏览器']
  },
  'vue-3-5': {
    difficulty: '基础到进阶', duration: '4-6 周',
    suitableFor: ['已经掌握 JavaScript 基础，希望开始组件化开发', '准备进入 Vue、Nuxt 或相关工作岗位', '需要构建包含表单、列表和状态交互的 Web 应用'],
    waitIf: ['还不能独立使用函数、数组和对象完成小项目', '尚未理解 DOM 事件和表单输入', '只是为了记框架 API，却没有 JavaScript 基础'],
    practiceTasks: ['实现一个可筛选的任务列表', '拆分父子组件并使用 props 与 emit 通信', '把重复的请求或表单逻辑提取为组合式函数']
  },
  'react-19': {
    difficulty: '基础到进阶', duration: '4-7 周',
    suitableFor: ['目标岗位或项目明确使用 React 生态', '想理解函数组件、Hooks 和声明式 UI', '需要学习 Next.js 或 React Native 的前置基础'],
    waitIf: ['JavaScript 函数、闭包和数组方法还不熟练', '当前主线是 Vue 且没有 React 项目需求', '容易把框架语法和 JavaScript 语言本身混在一起'],
    practiceTasks: ['实现带搜索和筛选的产品列表', '完成一个包含加载、错误和空状态的请求页面', '使用表单 Action 或常规事件完成一次提交反馈流程']
  },
  'typescript-5-9': {
    difficulty: '入门到进阶', duration: '2-4 周',
    suitableFor: ['已经能用 JavaScript 完成项目', '正在维护接口数据多、组件多或多人协作的代码库', '准备学习 Vue、React 或 Node.js 的工程项目'],
    waitIf: ['还没有掌握 JavaScript 对象、函数和模块', '试图用类型代替运行时数据校验', '只是为了消除报错而准备大量使用 any'],
    practiceTasks: ['为一个 JavaScript 项目补充基础类型', '用联合类型描述加载、成功和失败状态', '将 API 返回值从 unknown 校验后收窄为业务类型']
  },
  'web-baseline': {
    difficulty: '入门', duration: '2-3 天',
    suitableFor: ['需要决定新的 CSS 或 Web API 能否用于生产项目', '负责移动端、跨浏览器或企业环境兼容', '希望建立基于数据而不是经验的兼容策略'],
    waitIf: ['还没有 HTML 和 CSS 基础', '项目没有明确用户浏览器范围', '只是想背诵浏览器版本，而不是解决真实兼容问题'],
    practiceTasks: ['查询三个常用 CSS 能力的 Baseline 状态', '为一个新功能编写 @supports 降级方案', '根据项目用户数据写一份浏览器支持说明']
  },
  'nuxt-3': {
    difficulty: '进阶', duration: '3-5 周',
    suitableFor: ['已经熟悉 Vue 3 和组合式 API', '需要开发内容站、产品官网或带 SEO 的应用', '希望在 Vue 项目中加入服务端接口和混合渲染'],
    waitIf: ['Vue 组件、路由和异步请求仍不熟练', '还不能解释客户端和服务端的区别', '项目只是一个简单的纯客户端工具且没有 SSR 需求'],
    practiceTasks: ['创建静态页和动态详情页', '使用 useFetch 获取服务端数据并处理错误状态', '为页面增加 SEO、站点地图和一条 Nitro API']
  }
}

export type LearningStage = {
  step: number
  slug: string
  title: string
  duration: string
  level: string
  goal: string
  learn: string[]
  practice: string[]
  checkpoint: string[]
  resources: OfficialResource[]
}

export const learningStages: LearningStage[] = [
  { step: 1, slug: 'web-basics', title: '认识 Web 与开发环境', duration: '2-3 天', level: '零基础', goal: '知道网页如何从地址栏来到屏幕，并能运行自己的第一个本地页面。', learn: ['浏览器、服务器、URL 和 HTTP 的基本关系', 'VS Code、浏览器开发者工具和终端的用途', '文件、目录、扩展名与相对路径'], practice: ['创建 index.html 并用浏览器打开', '用开发者工具修改页面文字和样式', '在终端中进入项目目录并查看文件'], checkpoint: ['能解释 HTML、CSS、JavaScript 分别负责什么', '能打开 Console 和 Network 面板', '能看懂基本目录结构'], resources: [{ label: 'MDN Web 入门', href: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Getting_started', note: '从环境安装和第一个网站开始。' }] },
  { step: 2, slug: 'html', title: 'HTML：搭建有语义的页面', duration: '1-2 周', level: '基础', goal: '能使用正确的元素组织文章、表单、导航和媒体内容。', learn: ['标题、段落、列表、链接与图片', 'header、nav、main、section、article 等语义元素', '表单 label、input、button 和基础可访问性'], practice: ['制作个人介绍页', '制作一篇包含目录和图片的文章页', '制作登录或反馈表单'], checkpoint: ['页面没有全部使用 div', '图片有合理 alt，表单有可见 label', '标题层级连续且结构清楚'], resources: [{ label: 'MDN HTML 学习', href: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content', note: '按内容结构、链接、图片、表格和表单顺序学习。' }, { label: 'HTML 标准', href: 'https://html.spec.whatwg.org/', note: '作为深入查询资料，不需要从头通读。' }] },
  { step: 3, slug: 'css', title: 'CSS：布局、响应式与视觉基础', duration: '3-5 周', level: '基础', goal: '能把设计稳定实现为桌面和移动端页面。', learn: ['盒模型、选择器、层叠与继承', 'Flexbox、Grid、定位和层级', '响应式断点、相对单位和可访问的交互状态'], practice: ['复刻一个新闻列表和一个产品卡片列表', '实现桌面与手机导航切换', '用 Grid 和 Flex 分别完成同一布局'], checkpoint: ['没有依赖大量绝对定位完成主布局', '375px 下没有横向滚动', '按钮有 hover、active 和 focus-visible 状态'], resources: [{ label: 'MDN CSS 学习', href: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Styling_basics', note: '先掌握基础，再进入布局模块。' }, { label: 'web.dev Learn CSS', href: 'https://web.dev/learn/css/', note: '包含现代 CSS 与可访问性实践。' }] },
  { step: 4, slug: 'javascript', title: 'JavaScript：理解语言和浏览器交互', duration: '6-10 周', level: '核心', goal: '能独立实现交互、处理数据，并理解异步代码。', learn: ['变量、函数、数组、对象、作用域与模块', 'DOM、事件、表单和浏览器 API', 'Promise、async/await、事件循环和错误处理'], practice: ['待办事项应用', '调用公开 API 的搜索页面', '带校验、加载和错误状态的表单'], checkpoint: ['能解释值类型、引用类型和闭包基础', '会使用 map、filter、reduce 处理数据', '能处理请求成功、失败和等待状态'], resources: [{ label: 'MDN JavaScript 指南', href: 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide', note: '作为系统主线学习。' }, { label: 'JavaScript.info', href: 'https://javascript.info/', note: '适合补充语言细节和浏览器知识。' }] },
  { step: 5, slug: 'git', title: 'Git 与 GitHub：保存和协作代码', duration: '1 周', level: '必备工具', goal: '能安全记录修改、创建分支并把项目发布到远程仓库。', learn: ['仓库、提交、分支和合并', 'clone、pull、push 与远程仓库', '冲突产生原因和基本解决流程'], practice: ['为学习项目建立 Git 仓库', '每完成一个功能创建一次有意义的提交', '创建分支并合并一个小功能'], checkpoint: ['不会提交 node_modules 和密钥', '能用 git status 判断当前状态', '能说明 pull 与 push 的方向'], resources: [{ label: 'Git 官方教程', href: 'https://git-scm.com/docs/gittutorial', note: '了解基本命令和版本模型。' }, { label: 'GitHub Skills', href: 'https://skills.github.com/', note: '通过交互课程练习仓库协作。' }] },
  { step: 6, slug: 'browser-network', title: '浏览器、HTTP 与调试', duration: '2-3 周', level: '进阶基础', goal: '能从 Network、Console 和缓存信息定位常见网页问题。', learn: ['请求方法、状态码、Header 和 JSON', '缓存、Cookie、跨域和基础安全概念', '渲染流程、事件循环和性能指标'], practice: ['分析一个页面的请求瀑布图', '观察缓存前后请求差异', '定位一个跨域或接口错误'], checkpoint: ['能区分 4xx 与 5xx', '知道强缓存和协商缓存的基本区别', '能从 Network 面板复制请求和响应信息'], resources: [{ label: 'MDN HTTP', href: 'https://developer.mozilla.org/zh-CN/docs/Web/HTTP', note: '重点阅读请求、响应、状态码和缓存。' }, { label: 'Chrome DevTools', href: 'https://developer.chrome.com/docs/devtools/', note: '跟随官方文档练习调试面板。' }] },
  { step: 7, slug: 'typescript', title: 'TypeScript：给代码加上可靠边界', duration: '2-4 周', level: '进阶', goal: '能为接口、组件和业务状态设计清晰类型。', learn: ['基础类型、对象、函数与类型推断', '联合类型、泛型、unknown 与类型收窄', 'tsconfig 和第三方类型声明'], practice: ['把一个 JavaScript 项目迁移到 TypeScript', '为 API 返回值和错误状态建模', '用联合类型描述加载状态'], checkpoint: ['不依赖大量 any', '能区分类型检查与运行时校验', '会阅读常见 TypeScript 报错'], resources: [{ label: 'TypeScript Handbook', href: 'https://www.typescriptlang.org/docs/handbook/intro.html', note: '按 Everyday Types、Narrowing、Generics 顺序学习。' }] },
  { step: 8, slug: 'vue', title: 'Vue 3：组件化构建应用', duration: '4-6 周', level: '框架', goal: '能用 Vue 和 TypeScript 完成中小型单页应用。', learn: ['模板、响应式状态和计算属性', '组件 props、emit、slot 与组合式函数', 'Vue Router、状态管理和异步数据'], practice: ['带筛选和分页的列表应用', '拆分可复用表单组件', '实现路由、加载和空状态'], checkpoint: ['组件职责清楚且数据流单向', '能区分 computed 与 watch', '会处理组件卸载和异步副作用'], resources: [{ label: 'Vue 官方教程', href: 'https://cn.vuejs.org/tutorial/', note: '先完成互动教程，再阅读指南。' }, { label: 'Vue 官方指南', href: 'https://cn.vuejs.org/guide/introduction.html', note: '重点掌握基础、深入组件和逻辑复用。' }] },
  { step: 9, slug: 'nuxt', title: 'Nuxt 3：SSR、SEO 与完整 Web 应用', duration: '3-5 周', level: '应用框架', goal: '能构建可部署的内容站或包含服务端接口的 Vue 应用。', learn: ['文件路由、布局、中间件和插件', 'useFetch、useAsyncData 与渲染模式', 'SEO、Nitro API、缓存和部署'], practice: ['制作带详情页的内容站', '增加站点地图和结构化数据', '实现一个服务端 API 与错误处理'], checkpoint: ['理解 SSR、CSR 和预渲染的区别', '不会在服务端错误访问 window', '能完成一次生产构建和部署'], resources: [{ label: 'Nuxt 官方文档', href: 'https://nuxt.com/docs/getting-started/introduction', note: '按项目结构、路由、数据获取和部署学习。' }] },
  { step: 10, slug: 'quality', title: '工程质量：测试、性能与可访问性', duration: '持续学习', level: '工程实践', goal: '让项目不只“能运行”，还具备可维护、可验证和可访问的质量。', learn: ['单元测试、组件测试和端到端测试的边界', 'Core Web Vitals、资源优化和性能预算', '语义 HTML、键盘操作、对比度和屏幕阅读器'], practice: ['为工具函数和关键流程补测试', '用 Lighthouse 修复一轮问题', '只用键盘完整操作自己的页面'], checkpoint: ['关键业务有自动化验证', '移动端无横向溢出和明显布局偏移', '交互控件有可见焦点和明确标签'], resources: [{ label: 'Vitest 指南', href: 'https://vitest.dev/guide/', note: '适合 Vite 项目的单元测试。' }, { label: 'Playwright 文档', href: 'https://playwright.dev/docs/intro', note: '学习真实浏览器端到端测试。' }, { label: 'web.dev 性能课程', href: 'https://web.dev/learn/performance/', note: '建立性能指标与优化方法。' }, { label: 'WCAG 快速参考', href: 'https://www.w3.org/WAI/WCAG22/quickref/', note: '查询可访问性验收标准。' }] }
]

export type LearningTrack = {
  order: number
  slug: string
  name: string
  type: string
  description: string
  audience: string
  duration: string
  color: string
  official: OfficialResource
  stages: LearningStage[]
}

const trackStage = (step: number, slug: string, title: string, duration: string, level: string, goal: string, learn: string[], practice: string[], checkpoint: string[], resources: OfficialResource[]): LearningStage => ({
  step, slug, title, duration, level, goal, learn, practice, checkpoint, resources
})

export const learningTracks: LearningTrack[] = [
  {
    order: 1, slug: 'linux', name: 'Linux', type: '第 1 步 · 环境与服务器', color: 'green', duration: '5-7 天',
    description: '先准备网站运行环境，掌握目录、权限、进程、端口、日志和软件安装等高频操作。',
    audience: '本阶段产出：一台能够登录、安装软件并安全运行服务的 Linux 环境。',
    official: { label: 'Ubuntu Server 文档', href: 'https://ubuntu.com/server/docs', note: '安装、网络、软件与服务器管理官方指南。' },
    stages: [
      trackStage(1, 'environment', '连接服务器与认识系统', '1-2 天', '快速入门', '能通过 SSH 登录并理解网站文件应该放在哪里。', ['SSH、用户、sudo 和软件包管理', 'pwd、ls、cd、mkdir、cp、mv、rm', '目录结构、绝对路径和相对路径'], ['创建非 root 开发用户', '建立 /srv/webapp 项目目录', '上传并查看一个文本文件'], ['能独立登录服务器', '不使用 root 运行日常服务', '知道当前目录和文件所有者'], [{ label: 'Ubuntu 命令行', href: 'https://ubuntu.com/tutorials/command-line-for-beginners', note: '从终端与文件操作开始。' }]),
      trackStage(2, 'process-network', '权限、进程、端口与日志', '2-3 天', '常用操作', '能判断服务是否运行，以及为什么无法访问。', ['chmod、chown 与最小权限', 'ps、top、kill、systemctl、journalctl', 'ss、curl、端口与防火墙基础'], ['运行一个临时 HTTP 服务', '用 ss 找到监听端口', '创建并启动 systemd 服务'], ['能查看服务状态和日志', '能区分进程与端口', '不会随意开放全部防火墙端口'], [{ label: 'systemd 服务管理', href: 'https://ubuntu.com/server/docs/how-to-containers-services', note: '服务启动与运行管理入口。' }]),
      trackStage(3, 'server-ready', '为网站准备生产环境', '2 天', '阶段交付', '为 MySQL、Go、Vue 和 Nginx 准备清晰目录与基础安全设置。', ['环境变量与配置文件权限', '磁盘空间、时间同步和基础更新', '日志目录、备份目录与部署用户'], ['建立 releases、shared 和 logs 目录', '配置只开放 SSH/HTTP/HTTPS', '记录服务器初始化步骤'], ['重启后 SSH 仍可连接', '目录归属和权限正确', '初始化步骤可以重复执行'], [{ label: 'Ubuntu 安全建议', href: 'https://ubuntu.com/server/docs/security-introduction', note: '服务器安全与更新基础。' }])]
  },
  {
    order: 2, slug: 'mysql', name: 'MySQL', type: '第 2 步 · 数据库', color: 'yellow', duration: '7-10 天',
    description: '为网站设计数据结构，掌握建库建表、增删改查、索引、用户权限和备份恢复。',
    audience: '本阶段产出：可供 Go API 使用的用户与内容数据表，以及独立应用账号。',
    official: { label: 'MySQL 8.4 手册', href: 'https://dev.mysql.com/doc/refman/8.4/en/', note: '安装、SQL、权限和备份官方参考。' },
    stages: [
      trackStage(1, 'install-sql', '安装、连接与基础 SQL', '2-3 天', '快速入门', '能建库建表，并从命令行完成增删改查。', ['安装、启动、登录和配置位置', 'CREATE、INSERT、SELECT、UPDATE、DELETE', 'WHERE、ORDER BY、LIMIT 与 NULL'], ['创建 webapp 数据库', '建立 users 和 posts 表', '完成内容的增删改查'], ['危险更新前先 SELECT', '字段使用合适数据类型', '字符集统一为 utf8mb4'], [{ label: 'MySQL Tutorial', href: 'https://dev.mysql.com/doc/refman/8.4/en/tutorial.html', note: '数据库与 SQL 官方入门。' }]),
      trackStage(2, 'schema-index', '关系、约束与索引', '3-4 天', '网站数据', '让数据结构能表达网站业务，并支持常用查询。', ['主键、唯一约束、外键与时间字段', '一对多关系、JOIN 和分页', '普通索引、联合索引和 EXPLAIN'], ['给文章关联作者', '实现文章列表分页', '为登录邮箱和发布时间添加索引'], ['重复邮箱会被拒绝', '常用查询不全表扫描', '能解释每个索引服务哪个查询'], [{ label: 'MySQL Optimization', href: 'https://dev.mysql.com/doc/refman/8.4/en/optimization.html', note: '索引与查询优化。' }]),
      trackStage(3, 'account-backup', '应用账号、事务与备份', '2-3 天', '阶段交付', '安全地把数据库交给下一阶段的 Go 服务使用。', ['CREATE USER、GRANT 与最小权限', '事务提交、回滚和连接配置', 'mysqldump、恢复与配置保密'], ['创建只访问 webapp 的应用账号', '完成一次备份与恢复', '准备 Go 使用的数据库连接信息'], ['应用不使用 root 账号', '密码不提交进 Git', '备份文件可以实际恢复'], [{ label: 'MySQL 账号管理', href: 'https://dev.mysql.com/doc/refman/8.4/en/access-control.html', note: '用户和权限官方说明。' }, { label: '备份与恢复', href: 'https://dev.mysql.com/doc/refman/8.4/en/backup-and-recovery.html', note: '验证备份可用。' }])]
  },
  {
    order: 3, slug: 'go', name: 'Go', type: '第 3 步 · 后端 API', color: 'blue', duration: '10-14 天',
    description: '用 Go 连接 MySQL，实现网站需要的 REST API、参数校验、错误处理、测试和可执行服务。',
    audience: '本阶段产出：可管理用户和内容、能够被 Vue 3 调用的后端 API。',
    official: { label: 'A Tour of Go', href: 'https://go.dev/tour/', note: 'Go 官方交互式教程。' },
    stages: [
      trackStage(1, 'language-service', 'Go 语法与第一个 HTTP 服务', '3-4 天', '快速入门', '能用标准库启动 API 并返回 JSON。', ['go mod、package、struct、slice 和 map', '函数、方法、接口与显式 error', 'net/http、路由、JSON 编解码'], ['创建 webapp-api 模块', '实现 GET /health', '实现内存版文章列表 API'], ['代码通过 gofmt 和 go test', '错误都被明确处理', 'API 使用正确状态码'], [{ label: 'Go Tour', href: 'https://go.dev/tour/', note: '优先完成基础语法章节。' }, { label: 'Web Service 教程', href: 'https://go.dev/doc/tutorial/web-service-gin', note: '理解 REST API 的基本结构。' }]),
      trackStage(2, 'database-api', '连接 MySQL 与完成 CRUD', '4-6 天', '核心实现', '让 API 真正读写上一阶段设计的数据库。', ['database/sql、连接池和 context 超时', '分层组织 handler、service、repository', '输入校验、统一错误和 CORS'], ['实现文章 CRUD', '实现分页与按作者查询', '添加登录密码哈希或基础认证'], ['SQL 使用参数而非字符串拼接', '请求超时能取消查询', '错误响应格式保持一致'], [{ label: 'database/sql', href: 'https://go.dev/doc/database/', note: '官方数据库访问教程。' }]),
      trackStage(3, 'production-api', '测试、配置与 Linux 运行', '3-4 天', '阶段交付', '生成可部署文件，让 API 在 Linux 上长期稳定运行。', ['环境变量、日志和健康检查', 'httptest、集成测试与优雅关闭', '交叉编译、systemd 和本机端口'], ['为关键 API 补测试', '编译 Linux 可执行文件', '配置 systemd 并限制只监听本机'], ['重启服务器后 API 自动启动', '数据库密码不在代码中', '日志可以定位请求错误'], [{ label: 'Go 测试', href: 'https://go.dev/doc/tutorial/add-a-test', note: '为业务逻辑和 HTTP 接口补测试。' }])]
  },
  {
    order: 4, slug: 'vue3', name: 'Vue 3', type: '第 4 步 · 前端界面', color: 'purple', duration: '10-14 天',
    description: '使用 Vue 3 和 Vite 实现页面、组件、表单、路由与 API 调用，并生成可部署的静态资源。',
    audience: '本阶段产出：能够调用 Go API 的响应式网站界面，以及 dist 生产构建。',
    official: { label: 'Vue 3 官方教程', href: 'https://cn.vuejs.org/tutorial/', note: '组件、响应式与组合式 API 的交互式教程。' },
    stages: [
      trackStage(1, 'vue-basics', '创建项目与掌握组件基础', '3-4 天', '快速入门', '能用组件和响应式状态完成可交互页面。', ['Vite 项目、单文件组件和开发服务器', 'ref、computed、事件与表单绑定', 'props、emit 和组件拆分'], ['创建文章列表页面', '实现新增文章表单', '拆分导航、列表和表单组件'], ['能解释状态放在哪个组件', '列表有稳定 key', '表单可用键盘完成操作'], [{ label: 'Vue 快速上手', href: 'https://cn.vuejs.org/guide/quick-start.html', note: '创建 Vite + Vue 项目。' }]),
      trackStage(2, 'api-router', '路由、API 与完整页面状态', '4-6 天', '网站交互', '把 Vue 界面连接到 Go API，并处理真实请求状态。', ['Vue Router 与页面结构', 'fetch、环境变量和 API 封装', '加载、错误、空数据和提交反馈'], ['完成文章列表和详情路由', '调用 Go API 增删内容', '处理 404、网络失败和重复提交'], ['刷新详情页仍能访问', '错误有明确恢复操作', 'API 地址不硬编码在组件中'], [{ label: 'Vue Router', href: 'https://router.vuejs.org/zh/', note: '官方路由使用指南。' }, { label: 'Vue 最佳实践', href: 'https://cn.vuejs.org/guide/best-practices/production-deployment.html', note: '生产部署注意事项。' }]),
      trackStage(3, 'build-quality', '响应式、质量检查与生产构建', '3-4 天', '阶段交付', '生成可以交给 Nginx 托管的稳定静态资源。', ['移动端布局、语义 HTML 和可访问性', '类型检查、基础组件测试和错误检查', 'npm run build、dist 与生产环境变量'], ['检查 390px 和桌面布局', '验证键盘焦点和表单标签', '生成 dist 并本地预览'], ['页面没有横向滚动', '构建和类型检查通过', '直接访问路由有部署方案'], [{ label: 'Vue 生产部署', href: 'https://cn.vuejs.org/guide/best-practices/production-deployment.html', note: '构建和部署前检查。' }])]
  },
  {
    order: 5, slug: 'nginx', name: 'Nginx', type: '第 5 步 · 部署上线', color: 'orange', duration: '5-7 天',
    description: '用 Nginx 托管 Vue 静态资源、反向代理 Go API，并完成域名、HTTPS、缓存与上线检查。',
    audience: '本阶段产出：通过域名和 HTTPS 公开访问的完整网站，以及可重复的发布流程。',
    official: { label: 'Nginx 官方文档', href: 'https://nginx.org/en/docs/', note: '配置、反向代理和运维参考。' },
    stages: [
      trackStage(1, 'static-proxy', '静态站点与 API 反向代理', '2-3 天', '核心配置', '让 Nginx 同时对外提供 Vue 页面和 Go API。', ['server、listen、server_name 和 root', 'location、try_files 与前端路由回退', 'proxy_pass、请求头和上游超时'], ['部署 Vue dist', '将 /api 代理到本机 Go 服务', '用 nginx -t 检查并重载配置'], ['刷新前端路由不会 404', 'Go 端口不直接暴露公网', '配置修改前后都通过 nginx -t'], [{ label: 'Nginx 初学指南', href: 'https://nginx.org/en/docs/beginners_guide.html', note: '配置结构、静态文件和代理基础。' }]),
      trackStage(2, 'domain-https', '域名、DNS 与 HTTPS', '1-2 天', '安全上线', '让用户通过正式域名和 HTTPS 访问网站。', ['A/AAAA/CNAME 与 DNS 生效', 'TLS 证书、自动续期和 HTTP 跳转', 'Host、X-Forwarded-For 与真实客户端信息'], ['解析域名到服务器', '申请并配置证书', '验证 HTTP 自动跳转 HTTPS'], ['证书域名匹配且可续期', '页面无混合内容', 'API 能获得正确代理头'], [{ label: 'Nginx HTTPS', href: 'https://nginx.org/en/docs/http/configuring_https_servers.html', note: '官方 HTTPS 配置说明。' }]),
      trackStage(3, 'release-operate', '缓存、日志与可重复发布', '2 天', '最终交付', '完成上线检查，并建立后续更新和故障定位方式。', ['静态资源缓存与 HTML 不缓存策略', 'access.log、error.log、日志轮转和状态码', '版本目录、软链接、健康检查与回滚'], ['为哈希资源设置长期缓存', '制作部署脚本和回滚步骤', '模拟 API 停止并根据日志定位'], ['首页、API 和深层路由都正常', '新版本失败可以回滚', '数据库和配置已有备份'], [{ label: 'Nginx 管理与信号', href: 'https://nginx.org/en/docs/control.html', note: '安全重载与停止服务。' }])]
  }
]

export function getLearningTrack(slug: string) {
  return learningTracks.find(track => track.slug === slug)
}
