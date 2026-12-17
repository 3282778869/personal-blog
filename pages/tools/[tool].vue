<script setup lang="ts">
import { tools, stages, checks } from '~/data/studio'
import { siteConfig } from '~/utils/siteConfig'
const route = useRoute()
const tool = tools.find(t => t.id === route.params.tool)
if (!tool) throw createError({ statusCode:404, statusMessage:'Unknown tool' })
const id = tool.id
const stage = stages.find(s => s.link === route.path)
const { current, state, warning } = useProjects()
const marked = computed({
  get: () => current.value?.checks ?? state.value.standalone,
  set: (value: number[]) => {
    if (current.value) current.value.checks = value
    else state.value.standalone = value
  }
})
const fields = id === 'agents'
  ? ['技术栈与版本', '允许修改的目录', '验证命令', '额外限制']
  : ['目标用户与场景', '要解决的问题', '首版功能', '验收标准', '暂不实现']
const values = ref<string[]>([])
const name = ref('')
onMounted(() => { name.value = current.value?.name || '' })
const domain = ref('example.com')
const port = ref('3000')
const root = ref('/var/www/site')
const mode = ref('proxy')
const config = computed(() => siteConfig(domain.value,mode.value,root.value,port.value))
const output = computed(() => {
  if (id === 'nginx') return config.value.content || ''
  if (id === 'checklist') return '# '+(current.value?.name || '网站')+' · 上线验收\n\n'+checks.map((c,i) => '- ['+(marked.value.includes(i)?'x':' ')+'] '+c).join('\n')
  const agents = id === 'agents'
  const sections = fields.map((label,i) => '## '+label+'\n'+(values.value[i]?.trim() || '待补充'))
  if (agents) sections.push('## 协作流程\n先阅读项目说明并核对现有修改。只改动任务需要的文件。验证命令须与仓库配置一致。不得输出凭据，未经明确授权不得提交、推送或部署。\n\n## 交付\n列出修改、验证结果和未解决的风险。')
  else sections.push('## 验收记录\n- [ ] 验证主要操作\n- [ ] 检查错误恢复\n- [ ] 在手机和桌面复测')
  return '# '+(name.value.trim() || '我的项目')+(agents?' · AI 协作规范':' · 产品需求')+'\n\n'+sections.join('\n\n')
})
</script>
<template>
  <StudioPage label="开发工具" :title="tool.name" :intro="tool.text">
    <div class="fm-row"><NuxtLink :to="'/support/new?tool='+id" class="fm-link">对结果有疑问？联系肥猫 →</NuxtLink>
      <NuxtLink to="/tools" class="fm-link">← 全部工具</NuxtLink>
      <NuxtLink v-if="stage" :to="'/build/'+stage.id" class="fm-link">实战 · {{ stage.name }} →</NuxtLink>
      <NuxtLink v-if="current" to="/workspace" class="fm-link">我的项目 →</NuxtLink>
    </div>
    <div class="fm-grid">
      <section v-if="id==='nginx'" class="fm-panel">
        <label>站点类型<select v-model="mode"><option value="proxy">Node / Go 反向代理</option><option value="static">多页静态网站</option><option value="spa">单页应用（路由回退）</option></select></label>
        <label>域名<input v-model="domain" maxlength="253" autocapitalize="off"></label>
        <label v-if="mode==='proxy'">本机 HTTP 应用端口<input v-model="port" inputmode="numeric"></label>
        <label v-else>构建目录（不带结尾斜线）<input v-model="root"></label>
        <p>仅生成直接面向访客的 HTTP 站点片段。请放在 http 上下文，核对域名和目录或端口，先在测试环境运行 nginx -t。正式上线另需配置 HTTPS。不要覆盖已有证书和站点规则。</p>
        <a class="fm-link" href="https://nginx.org/en/docs/beginners_guide.html" target="_blank" rel="noopener">Nginx 官方指南 ↗</a>
      </section>
      <section v-else-if="id==='checklist'" class="fm-panel">
        <h3>{{ current?.name || '独立清单' }} · {{ marked.length }}/{{ checks.length }}</h3>
        <p>{{ warning || '在本机自动保存。导出前请核实每一项。' }}</p>
        <label class="fm-check" v-for="(c,i) in checks" :key="c"><input type="checkbox" :value="i" v-model="marked">{{ c }}</label>
      </section>
      <section v-else class="fm-panel">
        <p>在本页临时编辑，离开前请下载。请勿填写敏感信息。</p>
        <label>项目名称<input v-model="name" maxlength="80" placeholder="我的项目"></label>
        <label v-for="(label,i) in fields" :key="label">{{ label }}<textarea v-model="values[i]" rows="2" maxlength="3000" /></label>
      </section>
      <section class="fm-panel"><h3>文件预览</h3>
        <template v-if="output"><pre>{{ output }}</pre><FileActions :content="output" :file="tool.file" /></template>
        <p v-else role="alert">{{ config.error }}</p>
      </section>
    </div>
  </StudioPage>
</template>
