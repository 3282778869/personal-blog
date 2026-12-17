<script setup lang="ts">
import { stages } from '~/data/studio'
const { current } = useProjects()
</script>
<template>
  <StudioPage label="建站指南" title="从你所在的那一步开始" intro="按顺序完成十个阶段，或直接查看眼下需要的步骤。创建项目后可以记录进度。">
    <div class="fm-row">
      <NuxtLink class="fm-btn" to="/build/create">创建项目 →</NuxtLink>
      <NuxtLink v-if="current" class="fm-btn alt" to="/workspace">继续 {{ current.name }}</NuxtLink>
      <NuxtLink class="fm-link" to="/learning-guide">先学 Linux、MySQL、Go、Vue 与 Nginx →</NuxtLink>
    </div>
    <div class="fm-grid">
      <NuxtLink v-for="(s,i) in stages" :key="s.id" :to="'/build/'+s.id" class="fm-card">
        <small>步骤 {{ String(i+1).padStart(2,'0') }} ↗</small><h3>{{ s.name }}</h3><p>{{ s.task }}</p>
      </NuxtLink>
    </div>
  </StudioPage>
</template>
