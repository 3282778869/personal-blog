<script setup lang="ts">
import {ref,onMounted,onBeforeUnmount} from 'vue'
import {useRoute} from 'vue-router'
import SupportThread from '~/components/SupportThread.vue'
import {api,type Ticket} from '~/utils/support'
import {useDesk} from '~/console/desk'
const {board,expire}=useDesk()
const id=String(useRoute().params.id)
const ticket=ref<Ticket>()
const error=ref('')
const releasing=ref(false)
async function release(){
  const current=ticket.value
  if(!current || current.Released || releasing.value)return
  if(!window.confirm('确认释放工单 '+id+' 占用的本周名额？对话和交易记录会保留，客户仍可继续回复。此操作无法撤销。'))return
  releasing.value=true
  error.value=''
  try {
    const data=await api<Ticket>('admin/action',{ID:id,Version:current.Version,Action:'释放名额'})
    if(active && data.Version>=(ticket.value?.Version||0))ticket.value=data
  }catch(e:any){
    if(!active)return
    if(e.status===403)expire(e.message)
    else error.value=e.message
  }finally{ releasing.value=false }
}
let active=true
onBeforeUnmount(()=>{active=false})
onMounted(async()=>{
  if(!/^FM-[A-F0-9]{14}$/.test(id)){
    error.value='工单编号格式不正确'
    return
  }
  try {
    const data=await api<Ticket>('admin/view',{ID:id})
    if(active)ticket.value=data
  } catch(e:any) {
    if(!active)return
    if(e.status===403)expire(e.message)
    else error.value=e.message
  }
})
</script>
<template>
  <template v-if="ticket">
    <div v-if="ticket.Created>=board.WeekStart" class="quota fm-head">
      <span role="status">{{ ticket.Released?'本周名额已释放':'本单占用 1 个本周新工单名额' }}</span>
      <button v-if="!ticket.Released" class="sd-link" :disabled="releasing" @click="release">释放本周名额</button>
    </div>
    <p v-if="error" role="alert">{{ error }}</p>
    <SupportThread admin :ticket="ticket" :options="board.Settings" @update="ticket=$event"/>
  </template>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <p v-else role="status">正在读取工单…</p>
</template>
<style scoped>.quota{margin-bottom:12px;font-size:14px;color:var(--text-soft);min-height:36px}</style>
