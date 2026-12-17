<script setup lang="ts">
import { $fetch } from 'ofetch'
import { kinds, stages } from '~/data/studio'
const { add, warning } = useProjects()
const name = ref('')
const kind = ref(kinds[0])
const start = ref(0)
// Prerendered pages restore the query after hydration on direct visits.
const router = useRouter()
watch(() => router.currentRoute.value.query.from, from => {
  start.value = Math.max(0, stages.findIndex(s => s.id === from))
}, { immediate: true })
type Preview = { goal:string; steps:Array<{ id:string; name:string; check:string }> }
const enabled = useRuntimeConfig().public.goBackend
const preview = ref<Preview>()
const unavailable = ref(false)
onMounted(() => {
  if (!enabled) return
  watch([kind, start], async ([type, index], _, cleanup) => {
    const controller = new AbortController()
    cleanup(() => controller.abort())
    preview.value = undefined
    unavailable.value = false
    try {
      const result = await $fetch<Preview>('/api/v1/studio/plan', {
        query: { kind:type, start:stages[index]?.id },
        signal:controller.signal, timeout:5000, retry:0
      })
      if (!controller.signal.aborted) preview.value = result
    } catch {
      if (!controller.signal.aborted) unavailable.value = true
    }
  }, { immediate:true })
})
function create() {
  if (!name.value.trim()) return
  add({ name:name.value, kind:kind.value, start:start.value, done:[], notes:'', checks:[] })
  trackUsage('project')
  navigateTo('/workspace')
}
</script>
<template>
  <StudioPage label="建站指南 / 新项目" title="创建你的建站路线" intro="只保存在当前浏览器。更换设备或清理缓存前，请先导出项目。">
    <p role="alert" v-if="warning">{{ warning }}</p>
    <form class="fm-panel" @submit.prevent="create">
      <label>项目名称<input v-model="name" required maxlength="60" placeholder="例如，猫咪旅行日记"></label>
      <label>项目类型<select v-model="kind"><option v-for="k in kinds" :key="k">{{ k }}</option></select></label>
      <label>从哪一步开始<select v-model="start"><option v-for="(s,i) in stages" :key="s.id" :value="i">{{ i+1 }} · {{ s.name }}</option></select></label>
      <p>本次路线共 {{ stages.length-start }} 步，之前的阶段仍可在实战页查阅。</p>
      <section v-if="preview" class="fm-preview" aria-live="polite">
        <h3>{{ kind }} · 建议验收目标</h3>
        <p>{{ preview.goal }}</p>
        <details>
          <summary>查看 {{ preview.steps.length }} 步验收路线</summary>
          <p v-for="step in preview.steps" :key="step.id"><strong>{{ step.name }}</strong> · {{ step.check }}</p>
        </details>
      </section>
      <p v-else-if="unavailable" role="status">暂时无法取得建议，仍可使用本地路线。</p>
      <button class="fm-btn" :disabled="!name.trim()">生成我的路线 →</button>
    </form>
  </StudioPage>
</template>
