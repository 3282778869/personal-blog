<script setup lang="ts">
import {children} from '~/data/navigation'
const tracks=children('/learning-guide')
</script>
<template>
 <StudioPage label="学习中心" title="选择你的学习起点" intro="第一次搭建网站可以跟着编程路线动手。有具体问题时，直接搜索技术或工具。">
  <SiteSearch/>
  <div class="v-hub">
   <nav class="v-list" aria-label="学习导航">
    <NuxtLink v-for="d in children('/knowledge')" :key="d.path" :to="d.path">{{ d.title }}</NuxtLink>
   </nav>
   <div>
    <h2>编程学习</h2>
    <div class="v-steps"><NuxtLink v-for="(d,i) in tracks" :key="d.path" :to="d.path"><small>0{{ i+1 }}</small>{{ d.title }}</NuxtLink></div>
    <div v-for="d in children('/knowledge').slice(1)" :key="d.path" class="fm-block">
     <div class="fm-head"><h2>{{ d.title }}</h2><NuxtLink :to="d.path">查看{{ d.title }} →</NuxtLink></div>
     <p>{{ d.text }}</p>
     <div v-if="children(d.path).length" class="v-list"><NuxtLink v-for="item in children(d.path).slice(0,3)" :key="item.path" :to="item.path">{{ item.title }} ↗</NuxtLink></div>
    </div>
   </div>
  </div>
 </StudioPage>
</template>
