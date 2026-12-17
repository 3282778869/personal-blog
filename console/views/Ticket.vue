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
  <SupportThread v-if="ticket" admin :ticket="ticket" :options="board.Settings" @update="ticket=$event"/>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <p v-else role="status">正在读取工单…</p>
</template>
