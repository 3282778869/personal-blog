<script setup lang="ts">
const route=useRoute()
const query=ref('')
watch(()=>route.query.q,q=>{query.value=typeof q==='string'?q:''},{immediate:true})
function submit(){
 const q=query.value.trim()
 if(q)navigateTo({path:'/search',query:{q}})
}
onMounted(()=>{if(route.path==='/search'&&!query.value)document.querySelector<HTMLInputElement>('.v-search input')?.focus()})
</script>
<template>
 <form class="v-search" role="search" @submit.prevent="submit">
  <input v-model="query" type="search" aria-label="搜索全站内容" placeholder="搜索教程、技术、工具和案例" maxlength="64" required>
  <button class="fm-btn" :disabled="!query.trim()">搜索</button>
 </form>
</template>
