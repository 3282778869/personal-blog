<script setup lang="ts">
import {children} from '~/data/navigation'
</script>
<template>
 <StudioPage label="全部栏目" title="网站地图" intro="按栏目查找页面，或使用全站搜索定位具体问题。">
  <SiteSearch/>
  <div class="fm-grid">
   <section class="fm-card" v-for="d in children('/')" :key="d.path">
    <h2><NuxtLink :to="d.path">{{ d.title }} →</NuxtLink></h2>
    <div v-for="sub in children(d.path)" :key="sub.path" class="v-list">
     <NuxtLink :to="sub.path">{{ sub.title }}</NuxtLink>
     <NuxtLink class="fm-link" v-for="item in children(sub.path)" :key="item.path" :to="item.path">{{ item.title }}</NuxtLink>
    </div>
   </section>
  </div>
 </StudioPage>
</template>
