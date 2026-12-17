<script setup lang="ts">
import { joinKeywords, pageKeywords } from '~/data/seo-content'

const groups = [
  {
    name: '通用对话模型',
    description: '适合写作、分析、问答、文件处理和多模态任务。',
    models: [
      { name: 'ChatGPT', maker: 'OpenAI', href: 'https://chatgpt.com/', domain: 'chatgpt.com', accent: 'green', description: '面向通用问答、推理、写作、数据分析和图像理解的多模态 AI 助手。', tags: ['通用对话', '推理', '多模态'] },
      { name: 'Claude', maker: 'Anthropic', href: 'https://claude.ai/', domain: 'claude.ai', accent: 'orange', description: '擅长长文本阅读、严谨写作、代码分析和复杂任务协作。', tags: ['长文本', '写作', '代码'] },
      { name: 'Gemini', maker: 'Google', href: 'https://gemini.google.com/', domain: 'gemini.google.com', accent: 'blue', description: 'Google 的多模态 AI 助手，可处理文本、图片、文件和研究任务。', tags: ['多模态', '研究', 'Google 生态'] },
      { name: 'Microsoft Copilot', maker: 'Microsoft', href: 'https://copilot.microsoft.com/', domain: 'copilot.microsoft.com', accent: 'purple', description: '面向搜索、内容生成和 Microsoft 产品协作的通用 AI 助手。', tags: ['搜索', '办公', '图像生成'] }
    ]
  },
  {
    name: '中文与国产模型',
    description: '中文表达和本地使用场景覆盖更完整的常用模型。',
    models: [
      { name: 'DeepSeek', maker: 'DeepSeek', href: 'https://chat.deepseek.com/', domain: 'chat.deepseek.com', accent: 'blue', description: '以推理和代码能力见长的通用模型，支持联网搜索与文件处理。', tags: ['深度推理', '代码', '中文'] },
      { name: '通义千问', maker: 'Alibaba Cloud', href: 'https://chat.qwen.ai/', domain: 'chat.qwen.ai', accent: 'purple', description: '阿里云通义系列模型的官方对话入口，覆盖文本、视觉和代码任务。', tags: ['中文', '视觉', '代码'] },
      { name: 'Kimi', maker: 'Moonshot AI', href: 'https://www.kimi.com/', domain: 'kimi.com', accent: 'green', description: '适合长文阅读、资料整理、联网搜索与中文内容创作。', tags: ['长文本', '搜索', '中文写作'] },
      { name: '豆包', maker: 'ByteDance', href: 'https://www.doubao.com/', domain: 'doubao.com', accent: 'orange', description: '字节跳动推出的通用 AI 助手，支持对话、写作、图片和语音能力。', tags: ['通用对话', '图片', '语音'] }
    ]
  },
  {
    name: '搜索与编程',
    description: '更适合资料检索、代码生成、仓库理解和开发协作。',
    models: [
      { name: 'Perplexity', maker: 'Perplexity AI', href: 'https://www.perplexity.ai/', domain: 'perplexity.ai', accent: 'green', description: '以来源引用为核心的 AI 搜索与研究工具，适合快速整理公开资料。', tags: ['AI 搜索', '引用来源', '研究'] },
      { name: 'Grok', maker: 'xAI', href: 'https://grok.com/', domain: 'grok.com', accent: 'orange', description: 'xAI 推出的通用模型入口，覆盖实时信息、推理和内容生成。', tags: ['实时信息', '推理', '多模态'] },
      { name: 'GitHub Copilot', maker: 'GitHub', href: 'https://github.com/features/copilot', domain: 'github.com/features/copilot', accent: 'purple', description: '集成编辑器和 GitHub 工作流的 AI 编程助手，支持补全、解释与代码审查。', tags: ['代码补全', '代码审查', 'GitHub'] },
      { name: 'Cursor', maker: 'Anysphere', href: 'https://www.cursor.com/', domain: 'cursor.com', accent: 'blue', description: '围绕代码库理解、智能编辑和 Agent 工作流设计的 AI 代码编辑器。', tags: ['代码编辑器', 'Agent', '代码库理解'] }
    ]
  },
  {
    name: '图像与视频生成',
    description: '用于概念图、商业视觉、插画、视频和动态内容生成。',
    models: [
      { name: 'Midjourney', maker: 'Midjourney', href: 'https://www.midjourney.com/', domain: 'midjourney.com', accent: 'purple', description: '常用的高质量图像生成平台，适合概念设计、插画和风格化视觉。', tags: ['AI 绘画', '概念设计', '插画'] },
      { name: 'Adobe Firefly', maker: 'Adobe', href: 'https://firefly.adobe.com/', domain: 'firefly.adobe.com', accent: 'orange', description: 'Adobe 的生成式创意平台，支持图像、矢量和设计工作流。', tags: ['商业设计', '图像生成', 'Adobe'] },
      { name: 'Ideogram', maker: 'Ideogram AI', href: 'https://ideogram.ai/', domain: 'ideogram.ai', accent: 'green', description: '擅长图像中文字、海报、标识和视觉排版的生成式图像工具。', tags: ['文字生成', '海报', '设计'] },
      { name: 'FLUX Playground', maker: 'Black Forest Labs', href: 'https://playground.bfl.ai/', domain: 'playground.bfl.ai', accent: 'yellow', description: 'Black Forest Labs 提供的 FLUX 图像模型官方体验入口。', tags: ['FLUX', '图像生成', '提示词'] },
      { name: 'Runway', maker: 'Runway', href: 'https://runwayml.com/', domain: 'runwayml.com', accent: 'blue', description: '面向创作者的 AI 视频生成与编辑平台，支持文生视频和图生视频。', tags: ['AI 视频', '视频编辑', '创意制作'] },
      { name: '可灵 AI', maker: 'Kuaishou', href: 'https://klingai.com/', domain: 'klingai.com', accent: 'orange', description: '快手推出的图像与视频生成平台，覆盖文生视频和图生视频。', tags: ['视频生成', '图生视频', '中文'] }
    ]
  }
]

const pricing: Record<string, string> = {
  ChatGPT: '免费额度 / 订阅', Claude: '免费额度 / 订阅', Gemini: '免费额度 / 订阅',
  'Microsoft Copilot': '免费额度 / 订阅', DeepSeek: '免费使用', 通义千问: '免费额度',
  Kimi: '免费额度 / 订阅', 豆包: '免费额度', Perplexity: '免费额度 / 订阅',
  Grok: '免费额度 / 订阅', 'GitHub Copilot': '免费版 / 订阅', Cursor: '免费版 / 订阅',
  Midjourney: '付费订阅', 'Adobe Firefly': '免费额度 / 订阅', Ideogram: '免费额度 / 订阅',
  'FLUX Playground': '按量付费', Runway: '免费额度 / 订阅', '可灵 AI': '免费额度 / 订阅'
}

useSeoMeta({
  title: '常用 AI 模型与 AI 绘画工具导航',
  description: '常用 AI 模型官方入口，包含 ChatGPT、Claude、Gemini、DeepSeek、通义千问、Kimi、Midjourney、Firefly、Runway 等。',
  keywords: joinKeywords(pageKeywords.aiModels),
  ogTitle: '常用 AI 模型与生成工具导航',
  ogDescription: '通用对话、中文模型、AI 搜索、编程、绘画和视频生成工具官方入口。',
  ogType: 'website'
})

useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <section class="subpage-hero ai-hero" aria-labelledby="ai-title">
      <div>
        <p class="eyebrow">AI 模型导航</p>
        <h1 id="ai-title">常用 AI 模型与生成工具</h1>
        <p>按任务选择合适的模型，直接前往厂商官方入口。模型能力、地区可用性和收费方案请以官网最新说明为准。</p>
      </div>
      <aside class="subpage-hero__panel">
        <span>收录范围</span>
        <strong>对话 · 编程 · 绘画 · 视频</strong>
        <p>优先收录使用广泛、持续维护且具有明确官方入口的产品。</p>
      </aside>
    </section>

    <section class="section tools-section model-groups" aria-label="AI 模型列表">
      <section v-for="group in groups" :key="group.name" class="model-group" :aria-labelledby="`group-${group.name}`">
        <div class="model-group__heading">
          <h2 :id="`group-${group.name}`">{{ group.name }}</h2>
          <p>{{ group.description }}</p>
        </div>
        <div class="tools-grid">
          <article v-for="model in group.models" :key="model.name" class="tool-card" :data-accent="model.accent">
            <div class="tool-card__top">
              <span>{{ model.maker }}</span>
              <small class="pricing-badge">{{ pricing[model.name] }}</small>
            </div>
            <h3>{{ model.name }}</h3>
            <p>{{ model.description }}</p>
            <ul><li v-for="tag in model.tags" :key="tag">{{ tag }}</li></ul>
            <a :href="model.href" target="_blank" rel="noopener noreferrer">
              <span>{{ model.domain }}</span><strong>访问官网 ↗</strong>
            </a>
          </article>
        </div>
      </section>
    </section>
    <SiteFooter />
  </main>
</template>
