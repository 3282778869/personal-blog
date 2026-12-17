<script setup lang="ts">
import { kinds } from '~/data/studio'
useSeoMeta({ robots:'noindex, nofollow' })
const { state, current, remaining, progress, plan, add, warning, ready } = useProjects()
const { stats } = useStudioStats()
const message = ref('')
const picker = ref<HTMLInputElement>()
function rename(event: Event) {
  const input = event.target as HTMLInputElement
  if (!current.value) return
  current.value.name = input.value.trim() || current.value.name
  input.value = current.value.name
}
async function restore(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    if (file.size > 100000) throw Error()
    const backup = JSON.parse(await file.text())
    if (backup.version !== 1) throw Error()
    add(backup.project)
    message.value = '已作为新项目导入，原记录保留。'
  } catch { message.value = '导入失败，请选择本站导出的有效 JSON 文件（100 KB 以内）。' }
  input.value = ''
}
</script>
<template>
  <StudioPage label="本地工作区" title="我的项目" intro="记录保存在当前浏览器和域名下。请定期导出备份，勿填写密钥或密码。">
    <div class="fm-row">
      <NuxtLink class="fm-btn" to="/build/create">＋ 创建项目</NuxtLink>
      <button class="fm-btn alt" @click="picker?.click()">导入备份</button>
      <input hidden type="file" ref="picker" accept=".json" @change="restore">
      <FileActions v-if="current" download-only file="feimao-project.json" :content="JSON.stringify({version:1,project:current},null,2)" />
    </div>
    <p role="status">{{ message }}</p><p role="alert" v-if="warning">{{ warning }}</p>
    <div v-if="current" class="fm-grid">
      <section class="fm-panel">
        <label>切换项目<select v-model="state.active"><option v-for="(item,i) in state.list" :key="i" :value="i">{{ i+1 }} · {{ item.name }}</option></select></label>
        <h2>{{ current.name }} · {{ progress }}%</h2>
        <progress max="100" :value="progress" aria-label="项目进度" />
        <NuxtLink v-if="remaining[0]" class="fm-link" :to="'/build/'+remaining[0].id">继续 · {{ remaining[0].name }} →</NuxtLink>
        <strong v-else>已完成全部任务，记得导出备份。</strong>
        <div class="fm-row">
          <NuxtLink class="fm-btn" to="/support/new?from=workspace">发送给肥猫 →</NuxtLink>
          <NuxtLink class="fm-link" to="/support/tickets">我的工单</NuxtLink>
        </div>
        <p>发送前可预览和修改，项目备注不会自动上传。</p>
        <label>项目备注<textarea v-model="current.notes" maxlength="5000" rows="5" placeholder="记下待处理的问题和验收结果" /></label>
        <details><summary>编辑项目信息</summary>
          <label>名称<input :value="current.name" maxlength="60" @change="rename"></label>
          <label>类型<select v-model="current.kind"><option v-for="k in kinds" :key="k">{{ k }}</option></select></label>
        </details>
      </section>
      <section class="fm-panel"><h3>任务清单 · {{ plan.length-remaining.length }}/{{ plan.length }}</h3>
        <div class="fm-task" v-for="s in plan" :key="s.id">
          <label class="fm-check"><input v-model="current.done" type="checkbox" :value="s.id">{{ s.name }}</label>
          <NuxtLink class="fm-link" :to="'/build/'+s.id" :aria-label="'查看'+s.name">查看 →</NuxtLink>
        </div>
      </section>
    </div>
    <div v-else-if="ready" class="fm-panel"><h3>还没有项目</h3><p>选择起点后，这里会显示任务、进度和下一步操作。</p><NuxtLink class="fm-link" to="/build">先浏览十步路线 →</NuxtLink></div>
    <p v-if="ready" class="fm-usage">本浏览器累计访问 {{ stats.days }} 天 · {{ state.list.length }} 个项目 · 工具文件下载 {{ stats.files }} 次。统计仅保存在本机。</p>
  </StudioPage>
</template>
