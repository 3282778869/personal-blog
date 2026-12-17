<script setup lang="ts">
import {computed} from 'vue'
import DeskIcon from '../DeskIcon.vue'
import {money,when,activeRefund,expired,type Ticket} from '~/utils/support'
import {useDesk} from '~/console/desk'
const {board,filter,search,refresh,synced,syncError,incoming}=useDesk()
const last=(t:Ticket)=>t.Orders?.at(-1)
function group(t:Ticket){
 const o=last(t)
 if(activeRefund(o))return '售后'
 if(o?.Status==='待核款')return '待核款'
 if(o?.Status==='待评估')return '待评估'
 if(o?.Status==='待付款'&&expired(o.Expires))return '待核款'
 if(o?.Status==='已收款')return expired(o.Due)?'已到期':'待交付'
 if(['已撤回','已解决','已归档','已清理'].includes(t.State))return '已结'
 return '普通跟进'
}
const tags=['全部','待评估','待核款','待交付','已到期','售后','普通跟进','已结']
const items=computed(()=>(board.value?.Items||[]).filter(t=>
  (filter.value==='全部'||group(t)===filter.value)&&
  [t.ID,t.Form.Title,t.Form.Alias,t.Form.Kind,t.Form.Category,t.State,last(t)?.Level,last(t)?.Status].join(' ').toLowerCase().includes(search.value.trim().toLowerCase())))
const metrics=computed(()=>{
 const b=board.value
 if(!b)return []
 return [
  ['工单','全部工单',b.Items.length],
  ['待办','核款 / 售后 / 到期',b.Items.filter(t=>['待核款','售后','已到期'].includes(group(t))).length],
  ['实收','累计实收',money(b.Income)],
  ['退款','已退款',money(b.Refund)]
 ] as const
})
</script>
<template>
<div>
<section class="desk-metrics" aria-label="工单概览">
  <div v-for="[icon,name,value] in metrics" :key="icon"><DeskIcon :name="icon"/><span>{{ name }}</span><strong>{{ value }}</strong></div>
</section>
<p class="quota">本周新工单已用 {{ board.WeeklyUsed }} / {{ board.Settings.Weekly }} · 剩余 {{ Math.max(0,board.Settings.Weekly-board.WeeklyUsed) }} 个名额</p>
<section class="desk-queue">
  <div class="desk-tools">
    <label><DeskIcon name="搜索"/><input type="search" aria-label="搜索工单" v-model="search" placeholder="搜索标题、编号、项目或状态"></label>
    <select aria-label="队列" v-model="filter"><option v-for="g in tags" :key="g" :value="g">{{ g==='全部'?'全部队列':g }}</option></select>
    <button aria-label="刷新列表" title="刷新列表" @click="refresh"><DeskIcon name="刷新"/></button>
  </div>
  <div class="desk-line desk-labels"><span>工单 / 编号</span><span>状态</span><span>服务 / 队列</span><span>提交时间</span></div>
  <p class="desk-empty" v-if="!items.length">暂无匹配工单。</p>
  <RouterLink v-for="t in items" :key="t.ID" class="desk-line sd-ticket" :to="{name:'工单详情',params:{id:t.ID}}">
    <span><strong>{{ t.Form.Title }}</strong><small>{{ t.ID }} · {{ t.Form.Category }} {{ t.Form.Alias }}</small></span>
    <span><b :class="{waiting:['待受理','待处理'].includes(t.State),done:group(t)==='已结'}">{{ t.State }}</b></span>
    <span>{{ last(t)?.Level || '普通支持' }}<small>{{ group(t) }} {{ last(t)?.Status!==group(t)?last(t)?.Status:'' }}</small></span>
    <span>{{ when(t.Created) }}<small v-if="t.Released">已释放名额</small><small v-if="last(t)?.Due">约定 {{ when(last(t)!.Due) }}</small></span>
    <DeskIcon name="进入"/>
  </RouterLink>
  <footer class="fm-head">
    <button v-if="incoming" class="sd-link" @click="search='';filter='全部';incoming=0">收到 {{ incoming }} 张新工单，查看全部</button>
    <span v-else>共 {{ items.length }} 单，核款、售后与已付服务优先</span>
    <span role="status">{{ syncError || '自动更新 · '+synced }}</span>
  </footer>
</section>
</div>
</template>
<style scoped>.quota{margin:0 0 14px;color:var(--text-soft);font-size:14px}</style>
