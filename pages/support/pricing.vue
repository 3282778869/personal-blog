<script setup lang="ts">
import {api,money,expired,type Settings} from '~/utils/support'
const options=ref<Settings>()
const error=ref('')
useSeoMeta({robots:'noindex,nofollow'})
onMounted(async()=>{try{options.value=await api<Settings>('options')}catch{error.value='暂时无法读取服务价格，请稍后再试。'}})
</script>
<template>
 <StudioPage label="技术支持" title="服务与价格" intro="先免费提交问题，收到工单后再按需要申请额外服务。提交申请不会自动扣款。">
  <template v-if="options">
   <p>{{ options.Mode }} · {{ options.Mode!=='开放接单'||expired(options.Until)?'付费申请暂未开放':options.Billing?'由站长先确认服务范围和时间':'只登记服务意向，未开放付款，请勿转账。' }}</p>
   <div class="v-goals">
    <article class="fm-card"><small>普通支持</small><h2>免费</h2><p>按顺序处理，不承诺固定答复时间。</p></article>
    <article class="fm-card"><small>加急处理</small><h2>{{ money(options.Fast) }} / 次</h2><p>针对一个问题，优先提供书面诊断、排查步骤和一次追问，不保证修复。</p></article>
    <article class="fm-card"><small>专业支持</small><h2>{{ money(options.Pro) }} / 次</h2><p>预约一对一排查，最多 60 分钟，含书面摘要，不含整站开发。</p></article>
   </div>
  </template>
  <p v-else role="status">{{ error||'正在获取服务价格…' }}</p>
  <div class="fm-row"><NuxtLink class="fm-btn" to="/support/new">提交问题</NuxtLink><NuxtLink class="fm-link" to="/support/tickets">我的工单 →</NuxtLink></div>
 </StudioPage>
</template>
