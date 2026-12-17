<script setup lang="ts">
import { getLearningTrack, learningTracks } from '~/data/learning-content'
import { linuxEditorGuides, linuxLessons } from '~/data/linux-guide'
import { joinKeywords, siteSeo } from '~/data/seo-content'

const route = useRoute()
const track = computed(() => getLearningTrack(String(route.params.track)))
const isLinux = computed(() => track.value?.slug === 'linux')
const activeEditor = ref<'vim' | 'nano'>('vim')
const currentEditor = computed(() => {
  const editor = linuxEditorGuides.find(item => item.id === activeEditor.value)!
  return {
    ...editor,
    shortcuts: editor.shortcuts.map(shortcut => ({
      ...shortcut,
      keys: `${shortcut.keys}\nmacOS: ${shortcut.macKeys}`
    }))
  }
})
if (!track.value) throw createError({ statusCode: 404, statusMessage: '学习路线不存在' })

const bashCommands = new Set(['ssh', 'exit', 'whoami', 'pwd', 'hostnamectl', 'cat', 'uname', 'timedatectl', 'history', 'tail', 'adduser', 'usermod', 'id', 'su', 'sudo', 'ssh-keygen', 'ssh-copy-id', 'ls', 'cd', 'mkdir', 'touch', 'echo', 'cp', 'mv', 'find', 'rm', 'head', 'less', 'grep', 'nano', 'vim', 'diff', 'chmod', 'chown', 'apt', 'dpkg', 'curl', 'git', 'rsync', 'tree', 'uptime', 'top', 'free', 'df', 'du', 'sort', 'ps', 'kill', 'sleep', 'jobs', 'systemctl', 'journalctl', 'ip', 'ss', 'getent', 'ufw', 'dmesg', 'scp', 'tar'])

function escapeCode(value: string) {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!)
}

function highlightBash(source: string) {
  return source.split('\n').map((line) => {
    const commentIndex = line.indexOf('#')
    const code = commentIndex >= 0 ? line.slice(0, commentIndex) : line
    const comment = commentIndex >= 0 ? line.slice(commentIndex) : ''
    const tokens = code.split(/(\s+|"[^"]*"|'[^']*'|\$\([^)]+\)|\$[A-Za-z_][A-Za-z0-9_]*|--?[A-Za-z0-9-]+|\b\d+\b|(?:~|\.{0,2}\/|\/)[A-Za-z0-9_./{}*-]+)/g)
    let commandExpected = true
    const highlighted = tokens.map((token) => {
      if (!token) return ''
      if (/^\s+$/.test(token)) return token
      let type = ''
      if (/^["']/.test(token)) type = 'string'
      else if (/^\$/.test(token)) type = 'variable'
      else if (/^--?/.test(token)) type = 'option'
      else if (/^\d+$/.test(token)) type = 'number'
      else if (/^(?:~|\.{0,2}\/|\/)/.test(token)) type = 'path'
      else if (bashCommands.has(token) || commandExpected) type = 'command'
      commandExpected = token === 'sudo' || token === '|' || token === '&&'
      const escaped = escapeCode(token)
      return type ? `<span class="bash-${type}">${escaped}</span>` : escaped
    }).join('')
    return comment ? `${highlighted}<span class="bash-comment">${escapeCode(comment)}</span>` : highlighted
  }).join('\n')
}

function selectAdjacentEditor(direction: 1 | -1) {
  const index = linuxEditorGuides.findIndex(editor => editor.id === activeEditor.value)
  activeEditor.value = linuxEditorGuides[(index + direction + linuxEditorGuides.length) % linuxEditorGuides.length]!.id
}

useSeoMeta({
  title: () => `第 ${track.value!.order} 步：${track.value!.name} 网站开发快速使用`,
  description: () => `${track.value!.description} 包含 ${track.value!.stages.length} 个实战阶段、常用操作、练习任务、验收清单和官方资料。`,
  keywords: () => joinKeywords([track.value!.name, `${track.value!.name}教程`, `${track.value!.name}快速入门`, '网站搭建', '网站部署']),
  ogTitle: () => `网站开发第 ${track.value!.order} 步：${track.value!.name} · ${siteSeo.name}`,
  ogDescription: () => track.value!.description,
  ogType: 'article'
})

useHead({ titleTemplate: '%s · 肥猫开发指南' })
</script>

<template>
  <main id="main-content" class="site-shell subpage-shell" tabindex="-1">
    <SiteNav />
    <LearningLayout>
    <article v-if="track" class="learning-track-detail">
      <header class="learning-track-detail__hero">
        <NuxtLink class="content-detail__back" to="/learning-guide">← 返回网站实战路线</NuxtLink>
        <p class="eyebrow">{{ track.type }} · {{ track.duration }}</p><h1>{{ track.name }} 快速使用与实战</h1><p>{{ track.description }}</p>
        <div class="learning-track-detail__meta"><span>{{ track.stages.length }} 个阶段</span><span>{{ track.audience }}</span></div>
        <a v-if="!isLinux" class="official-entry" :href="track.official.href" target="_blank" rel="noopener noreferrer"><span><strong>{{ track.official.label }}</strong><small>{{ track.official.note }}</small></span><b>访问官方资料 ↗</b></a>
      </header>

      <section class="learning-overview learning-overview--detail">
        <div><p class="eyebrow">本阶段思路</p><h2>学到刚好能推动网站进入下一步</h2></div>
        <div class="learning-rules"><article><strong>理解用途</strong><h3>先知道它位于哪里</h3><p>明确当前技术在网站中的职责，以及它与上一步、下一步怎样连接。</p></article><article><strong>完成实战</strong><h3>所有练习进入同一项目</h3><p>不做无关的小例子，直接完善正在搭建的网站。</p></article><article><strong>按结果验收</strong><h3>达到交付标准再继续</h3><p>以可运行、可检查的结果判断是否完成，而不是以看完多少教程判断。</p></article></div>
      </section>

      <template v-if="isLinux">
        <section class="section linux-tutorial" aria-labelledby="linux-tutorial-title"><div class="section__heading"><p class="eyebrow">从第一个命令开始</p><h2 id="linux-tutorial-title">按顺序完成 Linux 服务器基础</h2><p>以下步骤以 Ubuntu Server 为例。代码块中的 IP、用户名和路径需要按你的服务器替换；每次只完成一步，确认预期结果后再继续。</p></div><template v-for="(lesson, index) in linuxLessons" :key="lesson.id"><article :id="lesson.id" class="linux-lesson"><header><span>第 {{ String(index + 1).padStart(2, '0') }} 步</span><h3>{{ lesson.title }}</h3></header><div class="linux-lesson__definition"><div><strong>专业解释</strong><p>{{ lesson.term }}</p></div><div><strong>大白话</strong><p>{{ lesson.plain }}</p></div></div><div class="linux-lesson__goal"><strong>这一节要做到</strong><p>{{ lesson.goal }}</p></div><div class="linux-code-block"><div><span>按顺序执行</span><small>bash</small></div><pre><code class="language-bash" v-html="highlightBash(lesson.code)" /></pre></div><section class="linux-lesson__notes"><div><h4>命令说明</h4><ul><li v-for="item in lesson.explanation" :key="item">{{ item }}</li></ul></div><div><h4>完成后的结果</h4><p>{{ lesson.expected }}</p></div></section><aside class="linux-lesson__caution"><strong>注意事项</strong><ul><li v-for="item in lesson.cautions" :key="item">{{ item }}</li></ul></aside></article><section v-if="lesson.id === 'read-edit-search'" class="linux-editor-guide" aria-labelledby="editor-guide-title"><div><p class="eyebrow">选择编辑器</p><h3 id="editor-guide-title">Vim 与 Nano 常用快捷键</h3><p>两者任选一种完成练习。Nano 更容易入门，Vim 更适合频繁使用终端编辑。</p></div><div class="linux-editor-tabs" role="tablist" aria-label="终端编辑器"><button v-for="editor in linuxEditorGuides" :id="`editor-tab-${editor.id}`" :key="editor.id" type="button" role="tab" :aria-selected="activeEditor === editor.id" :aria-controls="`editor-panel-${editor.id}`" :tabindex="activeEditor === editor.id ? 0 : -1" @click="activeEditor = editor.id" @keydown.left.prevent="selectAdjacentEditor(-1)" @keydown.right.prevent="selectAdjacentEditor(1)">{{ editor.name }}</button></div><article :id="`editor-panel-${currentEditor.id}`" class="linux-editor-panel" role="tabpanel" :aria-labelledby="`editor-tab-${currentEditor.id}`"><div class="linux-editor-panel__intro"><span>{{ currentEditor.term }}</span><p>{{ currentEditor.plain }}</p></div><div class="linux-code-block"><div><span>打开与保存示例</span><small>bash</small></div><pre><code class="language-bash" v-html="highlightBash(currentEditor.code)" /></pre></div><dl class="linux-shortcuts"><div v-for="shortcut in currentEditor.shortcuts" :key="shortcut.keys"><dt><kbd>{{ shortcut.keys }}</kbd></dt><dd>{{ shortcut.description }}</dd></div></dl><aside class="linux-lesson__caution"><strong>注意事项</strong><ul><li v-for="item in currentEditor.cautions" :key="item">{{ item }}</li></ul></aside></article></section></template></section>

        <section class="section linux-official" aria-labelledby="linux-official-title"><div><p class="eyebrow">官方资料</p><h2 id="linux-official-title">Ubuntu Server 官方文档</h2><p>遇到系统配置、网络、软件包或安全问题时，以发行版官方文档为最终参考。</p></div><a :href="track.official.href" target="_blank" rel="noopener noreferrer"><span>{{ track.official.href }}</span><strong>打开官网 ↗</strong></a></section>
      </template>

      <section v-else class="section learning-path" :aria-labelledby="`path-${track.slug}`">
        <div class="section__heading"><p class="eyebrow">详细学习思路</p><h2 :id="`path-${track.slug}`">{{ track.name }} 的 {{ track.stages.length }} 个实战阶段</h2><p>先完成常用操作，再连接真实网站，最后按检查清单交付本阶段成果。</p></div>
        <div class="learning-stage-list">
          <details v-for="(stage, index) in track.stages" :key="stage.slug" class="learning-stage" :open="index === 0">
            <summary><span class="learning-stage__number">{{ String(stage.step).padStart(2, '0') }}</span><span class="learning-stage__summary"><small>{{ stage.level }} · {{ stage.duration }}</small><strong>{{ stage.title }}</strong><em>{{ stage.goal }}</em></span><span class="learning-stage__toggle" aria-hidden="true">+</span></summary>
            <div class="learning-stage__body">
              <section><h3>需要学习</h3><ul><li v-for="item in stage.learn" :key="item">{{ item }}</li></ul></section>
              <section><h3>动手练习</h3><ul><li v-for="item in stage.practice" :key="item">{{ item }}</li></ul></section>
              <section><h3>进入下一步前</h3><ul><li v-for="item in stage.checkpoint" :key="item">{{ item }}</li></ul></section>
              <section class="learning-stage__resources"><h3>官方资料与延伸阅读</h3><a v-for="resource in stage.resources" :key="resource.href" :href="resource.href" target="_blank" rel="noopener noreferrer"><span><strong>{{ resource.label }}</strong><small>{{ resource.note }}</small></span><b>打开 ↗</b></a></section>
            </div>
          </details>
        </div>
      </section>

      <nav class="detail-related learning-track-related" aria-label="网站开发其他步骤"><NuxtLink v-for="item in learningTracks.filter(item => item.slug !== track!.slug)" :key="item.slug" :to="`/learning-guide/${item.slug}`">第 {{ item.order }} 步 · {{ item.name }}</NuxtLink></nav>
    </article>
    </LearningLayout>
    <SiteFooter />
  </main>
</template>
