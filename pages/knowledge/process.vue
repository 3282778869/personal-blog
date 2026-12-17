<script setup lang="ts">
import {developmentStages} from '~/data/development-process'
</script>
<template>
 <StudioPage label="学习中心" title="软件开发全流程" intro="了解团队在七个阶段中的分工和交付物。个人建站可以直接使用十步指南。">
 <NuxtLink class="fm-link" to="/build">查看十步建站指南 →</NuxtLink>
    <section id="process-map" class="process-map" aria-labelledby="map-title"><div class="section__heading"><p class="eyebrow">端到端路线</p><h2 id="map-title">从需求到运营的完整过程</h2><p>实际项目可以并行或回退，但每个阶段都要有明确结果，不能只凭“应该差不多”进入下一步。</p></div><ol class="process-stage-list"><li v-for="stage in developmentStages" :id="stage.id" :key="stage.id" class="process-stage"><div class="process-stage__heading"><span>{{ stage.number }}</span><div><small>{{ stage.outcome }}</small><h3>{{ stage.title }}</h3><p>{{ stage.description }}</p></div></div><div class="process-stage__details"><div><h4>关键任务</h4><ul><li v-for="task in stage.tasks" :key="task">{{ task }}</li></ul></div><div><h4>阶段交付物</h4><ul><li v-for="item in stage.deliverables" :key="item">{{ item }}</li></ul></div><div><h4>主要参与者</h4><p>{{ stage.roles }}</p></div></div></li></ol></section>

 </StudioPage>
</template>
