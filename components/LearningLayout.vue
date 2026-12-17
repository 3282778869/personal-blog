<script setup lang="ts">
import {trail,children,byPath} from '~/data/navigation'
const route=useRoute()
const current=computed(()=>trail(route.path).at(-1))
const peers=computed(()=>children(current.value?.parent||''))
const position=computed(()=>peers.value.findIndex(d=>d.path===route.path))
const related:Record<string,string>={
 '/learning-guide/linux':'/build/host','/learning-guide/mysql':'/build/stack',
 '/learning-guide/go':'/cases/feimao','/learning-guide/vue3':'/frontend-skills',
 '/learning-guide/nginx':'/tools/nginx'
}
const nextTask=computed(()=>byPath.get(related[route.path]||'/tools'))
const expanded=ref(false)
const body=ref<HTMLElement>()
const toc=ref<{title:string;id:string}[]>([])
onMounted(()=>{
 expanded.value=window.innerWidth>1150
 toc.value=Array.from(body.value?.querySelectorAll('h2')||[]).map((h,i)=>{
  if(!h.id)h.id='section-'+(i+1)
  return {title:h.textContent||'',id:h.id}
 })
})
</script>
<template>
 <div class="v-reading">
  <aside><details :open="expanded"><summary>同栏内容</summary><NuxtLink v-for="d in peers" :key="d.path" :to="d.path">{{ d.title }}</NuxtLink></details></aside>
  <div ref="body" class="v-body">
   <slot/>
   <nav class="v-next" aria-label="继续阅读">
    <NuxtLink v-if="position>0" :to="peers[position-1]!.path">上一篇 · {{ peers[position-1]!.title }}</NuxtLink>
    <NuxtLink v-if="peers[position+1]" :to="peers[position+1]!.path">下一篇 · {{ peers[position+1]!.title }}</NuxtLink>
    <NuxtLink v-if="nextTask" :to="nextTask.path">动手实践 · {{ nextTask.title }} →</NuxtLink>
    <NuxtLink to="/support/new">提交问题 →</NuxtLink>
   </nav>
  </div>
  <aside><details :open="expanded"><summary>本页目录</summary><a v-for="d in toc" :key="d.id" :href="'#'+d.id">{{ d.title }}</a></details></aside>
 </div>
</template>
