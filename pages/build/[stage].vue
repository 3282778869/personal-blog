<script setup lang="ts">
import { stages } from '~/data/studio'
const route = useRoute()
const index = stages.findIndex(s => s.id === route.params.stage)
const stage = stages[index]
if (!stage) throw createError({ statusCode:404, statusMessage:'Unknown stage' })
const next = stages[index+1]
const { current, plan, warning } = useProjects()
</script>
<template>
  <StudioPage :label="'建站指南 / '+(index+1)+' · 10'" :title="stage.name" :intro="stage.task">
    <div class="fm-panel">
      <NuxtLink class="fm-link" :to="stage.link">{{ stage.action }} ↗</NuxtLink>
      <h3>操作示例</h3><p>{{ stage.example }}</p>
      <h3>完成标准</h3><p>{{ stage.check }}</p>
      <h3>卡住时先检查</h3><p>{{ stage.issue }}</p>
      <NuxtLink class="fm-link" :to="'/support/new?stage='+stage.id">这一步遇到困难？联系肥猫 →</NuxtLink>
      <h3>交给 AI 核对</h3>
      <pre>请结合{{ current?.kind || '网站' }}的现有文件，帮我核对「{{ stage.name }}」。{{ stage.task }}验收目标为「{{ stage.check }}」。请列出证据、缺失项和最小验证步骤，先不要修改文件或发布。</pre>
      <label v-if="current && plan.includes(stage)" class="fm-check"><input type="checkbox" v-model="current.done" :value="stage.id">{{ current.name }} · 已达到完成标准</label>
      <NuxtLink v-else class="fm-link" :to="'/build/create?from='+stage.id">从此阶段创建项目 →</NuxtLink>
      <p v-if="warning" role="alert">{{ warning }}</p>
    </div>
    <div class="fm-row">
      <NuxtLink class="fm-btn" v-if="next" :to="'/build/'+next.id">下一步 · {{ next.name }} →</NuxtLink>
      <NuxtLink class="fm-link" :to="current?'/workspace':'/build'">返回路线</NuxtLink>
    </div>
  </StudioPage>
</template>
