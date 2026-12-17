<script setup lang="ts">
import {primary,children,links,trail} from '~/data/navigation'
import {getPostCategory,posts} from '~/data/portfolio-content'
const categories=[...new Set(posts.map(p=>getPostCategory(p.slug)))]
const route=useRoute()
const crumbs=computed(()=>trail(route.path))
const section=computed(()=>crumbs.value[1]?.path||'/')
const menu=ref(false),open=ref(''),nav=ref<HTMLElement>(),toggle=ref<HTMLButtonElement>()
const groups:Record<string,{label:string;items:ReturnType<typeof links>}[]>={
 '/build':[{label:'开始建站',items:children('/build').slice(0,6)},{label:'部署与维护',items:children('/build').slice(6)}],
 '/tools':[{label:'项目规划',items:children('/tools').slice(0,2)},{label:'部署与资源',items:children('/tools').slice(2)}],
 '/knowledge':[{label:'学习与阅读',items:children('/knowledge')},{label:'编程学习',items:children('/learning-guide')}],
 '/support':[{label:'肥猫技术支持',items:children('/support')}]
}
const theme=useState('theme',()=> 'paper')
const themes=['paper','midnight','dark']
function switchTheme(){
 theme.value=themes[(themes.indexOf(theme.value)+1)%themes.length]!
 try{localStorage.setItem('fm-theme',theme.value)}catch{}
}
useHead(()=>({htmlAttrs:{lang:'zh-CN'},bodyAttrs:{class:'portfolio-home','data-theme':theme.value},meta:[{name:'theme-color',content:'#ffffff'}]}))
function close(){menu.value=false;open.value=''}
function outside(e:Event){if(!nav.value?.contains(e.target as Node))close()}
function keys(e:KeyboardEvent){
 if(e.key==='Escape'&&(open.value||menu.value)){
  const trigger=menu.value?toggle.value:nav.value?.querySelector<HTMLButtonElement>('[aria-expanded=true]')
  close();trigger?.focus()
 }
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();close()
  if(route.path==='/search')document.querySelector<HTMLInputElement>('.v-search input')?.focus()
  else navigateTo('/search')
 }
}
onMounted(()=>{
 try{const saved=localStorage.getItem('fm-theme');if(saved&&themes.includes(saved))theme.value=saved}catch{}
 document.addEventListener('keydown',keys)
 document.addEventListener('pointerdown',outside)
 document.addEventListener('focusin',outside)
})
onBeforeUnmount(()=>{
 document.removeEventListener('keydown',keys)
 document.removeEventListener('pointerdown',outside)
 document.removeEventListener('focusin',outside)
})
watch(()=>route.fullPath,close)
</script>
<template>
 <a class="skip-link" href="#main-content">跳至主要内容</a>
 <header ref="nav" class="v-head">
  <div class="v-bar">
   <NuxtLink class="v-logo" to="/" @click="close"><b>FM</b>肥猫开发指南</NuxtLink>
   <nav id="primary-navigation" aria-label="主导航" :class="{shown:menu}">
    <div v-for="item in primary" :key="item.path" class="v-item" :class="{active:section===item.path}">
     <NuxtLink :to="item.path" @click="close">{{ item.title }}</NuxtLink>
     <button v-if="groups[item.path]" :aria-label="item.title+'子菜单'" :aria-expanded="open===item.path" @click="open=open===item.path?'':item.path"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="m3 5 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button>
     <div v-if="groups[item.path]" v-show="open===item.path" class="v-fly">
      <div v-for="group in groups[item.path]" :key="group.label">
       <strong>{{ group.label }}</strong>
       <NuxtLink v-for="d in group.items" :key="d.path" :to="d.path" @click="close">{{ d.title }}</NuxtLink>
      </div>
      <div v-if="item.path==='/knowledge'">
       <strong>文章分类</strong>
       <NuxtLink v-for="category in categories" :key="category" :to="{path:'/articles',query:{category}}" @click="close">{{ category }}</NuxtLink>
      </div>
     </div>
    </div>
    <div class="v-mobile"><NuxtLink v-for="d in links('/workspace','/support/tickets','/about','/sitemap')" :key="d.path" :to="d.path" @click="close">{{ d.title }}</NuxtLink></div>
   </nav>
   <div class="v-actions">
    <NuxtLink to="/search" aria-label="全站搜索" title="全站搜索 Ctrl / ⌘ + K" @click="close"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></NuxtLink>
    <button aria-label="切换主题" @click="switchTheme">◐</button>
    <NuxtLink to="/workspace" class="v-work">我的项目</NuxtLink>
    <button ref="toggle" class="v-toggle" aria-label="切换导航" aria-controls="primary-navigation" :aria-expanded="menu" @click="menu=!menu;open=menu?section:''">{{ menu?'×':'☰' }}</button>
   </div>
  </div>
 </header>
 <nav v-if="crumbs.length>1" class="v-crumb" aria-label="面包屑">
  <template v-for="(item,i) in crumbs" :key="item.path">
   <span v-if="i" aria-hidden="true">/</span>
   <NuxtLink v-if="i<crumbs.length-1" :to="item.path">{{ item.title }}</NuxtLink>
   <strong v-else aria-current="page">{{ item.title }}</strong>
  </template>
 </nav>
</template>
