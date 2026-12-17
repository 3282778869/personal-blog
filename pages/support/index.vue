<script setup lang="ts">
import {children} from '~/data/navigation'
const route=useRoute()
useSeoMeta({robots:'noindex,nofollow'})
const router=useRouter()
onMounted(()=>onNuxtReady(()=>{
 const {tab,from,tool,stage}=route.query
 if(/^#[a-f0-9]{64}$/.test(location.hash)||tab==='lookup')
   location.replace('/support/tickets'+location.hash)
 else if(from||tool||stage)router.replace({path:'/support/new',query:{from,tool,stage}})
}))
</script>
<template>
 <StudioPage label="肥猫技术支持" title="需要技术帮助？" intro="新问题可以免费提交。已提交的工单，请使用私密查询码查看回复。">
  <div class="v-goals">
   <NuxtLink class="fm-card" v-for="d in children('/support')" :key="d.path" :to="d.path"><h2>{{ d.title }} →</h2><p>{{ d.text }}</p></NuxtLink>
  </div>
  <section class="fm-block"><h2>发送之前</h2><p>说明遇到的问题、预期结果和已尝试的方法。请先移除密码、密钥和个人资料，提交后保存好查询码。</p><NuxtLink class="fm-link" to="/search">先搜索解决方案 →</NuxtLink></section>
 </StudioPage>
</template>
