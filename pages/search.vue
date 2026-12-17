<script setup lang="ts">
import { $fetch } from 'ofetch'
import {directory,byPath} from '~/data/navigation'
type Result={path:string;title:string;text:string;group:string}
useSeoMeta({robots:'noindex,follow'})
const route=useRoute()
const enabled=useRuntimeConfig().public.goBackend
const q=computed(()=>String(route.query.q||'').trim().slice(0,64))
const group=computed(()=>String(route.query.group||''))
const {data, status, error}=await useAsyncData('site-results',async():Promise<Result[]>=>{
 if(!q.value)return []
 if(enabled)return await $fetch<Result[]>('/api/v1/studio/search',{query:{q:q.value},timeout:5000})
 return directory.filter(d=>!d.hidden&&[d.title,d.text].join(' ').toLowerCase().includes(q.value.toLowerCase())).map(d=>({...d,group:byPath.get(d.parent)?.title||'栏目'}))
},{server:false,watch:[q],default:()=>[]})
watch(status,value=>{
 if(value==='success'&&q.value&&!data.value.length)trackUsage('empty-search')
})
const groups=computed(()=>[...new Set(data.value.map(d=>d.group))])
const results=computed(()=>groups.value.includes(group.value)?data.value.filter(d=>d.group===group.value):data.value)
</script>
<template>
 <StudioPage title="全站搜索" label="查找内容" intro="搜索公开的指南、工具、学习内容与案例。请勿输入查询码或隐私信息。">
  <SiteSearch/>
  <div v-if="!q" class="fm-row"><NuxtLink v-for="word in ['Nginx','部署','Vue','拾光岁笺','画里寻物']" :key="word" :to="{path:'/search',query:{q:word}}" class="fm-btn alt">{{ word }}</NuxtLink></div>
  <p v-else-if="status==='pending'||status==='idle'" role="status">正在查找…</p>
  <p v-else-if="error" role="alert">暂时无法搜索，请稍后重试或浏览网站地图。</p>
  <template v-else>
   <p role="status">{{ results.length?'找到 '+results.length+' 条结果':'未找到相关内容，试试简短的技术名称。' }}</p>
   <div class="fm-row" v-if="groups.length"><NuxtLink v-for="g in ['',...groups]" :key="g" class="fm-btn" :class="{alt:g!==group}" :to="{path:'/search',query:{q,group:g||undefined}}">{{ g||'全部' }}</NuxtLink></div>
   <div class="fm-grid"><NuxtLink class="fm-card" v-for="d in results" :key="d.path" :to="d.path"><small>{{ d.group }}</small><h3>{{ d.title }} ↗</h3><p>{{ d.text }}</p></NuxtLink></div>
  </template>
  <div class="fm-row fm-block"><NuxtLink class="fm-link" to="/sitemap">浏览网站地图 →</NuxtLink><NuxtLink class="fm-link" to="/support/new">提交技术问题 →</NuxtLink></div>
 </StudioPage>
</template>
