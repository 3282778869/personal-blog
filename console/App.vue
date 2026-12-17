<script setup lang="ts">
import {computed,ref,onMounted,onBeforeUnmount,provide,watch,watchEffect} from 'vue'
import {useRoute} from 'vue-router'
import {links,router} from './router'
import DeskIcon from './DeskIcon.vue'
import {api,localDate,iso,type Settings} from '~/utils/support'
import {deskKey,type Board} from '~/console/desk'
const route=useRoute()
const active=computed(()=>links.find(l=>route.path===l.path || route.path.startsWith(l.path+'/')) || links[0])
const detail=computed(()=>!!route.params.id)
const title=computed(()=>detail.value?'工单详情':active.value.name==='工单'?'工单中心':active.value.name)
watchEffect(()=>{document.title=title.value+' · 肥猫技术支持'})
const board=ref<Board>(),settings=ref<Settings>()
const key=ref(''),err=ref(''),busy=ref(false),notice=ref(''),search=ref(''),filter=ref('全部')
const fast=ref(39.9),pro=ref(99.9),until=ref('')
function expire(message:string){
 board.value=undefined;settings.value=undefined;err.value=message
 search.value='';filter.value='全部'
}
async function call(fn:()=>Promise<void>){
 if(busy.value)return
 busy.value=true;err.value='';notice.value=''
 try{await fn()}catch(e:any){err.value=e.message;if(e.status===403)expire(e.message)}
 finally{busy.value=false}
}
const synced=ref(''),syncError=ref(''),incoming=ref(0)
let polling=false
let timer:number|undefined
function setBoard(data:Board){
 board.value=data
 synced.value=new Date().toLocaleTimeString('zh-CN',{hour12:false,timeZone:'Asia/Shanghai'})
 syncError.value=''
}
async function poll(){
 if(document.hidden||polling||busy.value||route.name!=='工单'||!board.value)return
 const before=board.value
 polling=true
 try{
  const data=await api<Board>('admin/list')
  // Ignore a late response after navigation, manual refresh, or logout.
  if(before!==board.value||busy.value||route.name!=='工单')return
  const ids=new Set(before.Items.map(t=>t.ID))
  incoming.value+=data.Items.filter(t=>!ids.has(t.ID)).length
  setBoard(data)
 }catch(e:any){
  if(before!==board.value||busy.value||route.name!=='工单')return
  if(e.status===403){expire(e.message)}
  else syncError.value='自动刷新失败，将自动重试。'
 }finally{polling=false}
}
onMounted(()=>{
 timer=window.setInterval(poll,10000)
 document.addEventListener('visibilitychange',poll)
})
onBeforeUnmount(()=>{
 window.clearInterval(timer)
 document.removeEventListener('visibilitychange',poll)
})
async function load(){
 const data=await api<Board>('admin/list')
 setBoard(data);incoming.value=0;settings.value={...data.Settings};until.value=localDate(data.Settings.Until)
 fast.value=data.Settings.Fast/100;pro.value=data.Settings.Pro/100
}
function login(){call(async()=>{await api('admin/login',{Key:key.value.trim()});key.value='';await load()})}
function logout(){call(async()=>{await api('admin/logout');expire('');await router.replace({name:'工单'})})}
function save(){call(async()=>{
 if(!confirm('确认更新接单和价格规则？已锁定的服务价格不变。'))return
 await api('admin/settings',{Settings:{...settings.value,Fast:Math.round(fast.value*100),Pro:Math.round(pro.value*100),Until:iso(until.value)}})
 await load();notice.value='设置已保存'
})}
provide(deskKey,{
 board:computed(()=>board.value!),busy,filter,search,settings,fast,pro,until,synced,syncError,incoming,
 refresh:()=>call(load),save,expire
})
watch(()=>route.path,()=>{
 err.value='';notice.value=''
 if(board.value&&!detail.value&&active.value.name!=='访问统计')call(load)
})
onMounted(()=>{call(async()=>{try{await load()}catch(e:any){if(!e.message.includes('会话'))throw e}})})
</script>
<template>
  <main class="sd-admin fm" :class="{'desk-auth':!board}">
    <form v-if="!board" class="fm-panel sd-login" @submit.prevent="login">
      <div class="desk-brand"><DeskIcon name="猫"/>肥猫技术支持</div>
      <h1>登录工作台</h1>
      <label>管理员登录密钥<input type="password" autocomplete="current-password" required v-model="key" placeholder="输入登录密钥"></label>
      <button class="fm-btn" :disabled="busy">登录后台 →</button>
      <p>会话有效期一小时，请勿在公共设备上保存密钥。</p>
      <p role="alert" v-if="err">{{ err }}</p>
    </form>
    <template v-else>
      <aside class="desk-rail">
        <strong class="desk-brand"><DeskIcon name="猫"/>肥猫技术支持</strong>
        <nav aria-label="管理后台">
          <RouterLink v-for="link in links" :key="link.path" :to="link.path" :class="{selected:active.path===link.path}"><DeskIcon :name="link.name"/>{{ link.name }}</RouterLink>
        </nav>
        <button class="desk-exit" @click="logout"><DeskIcon name="退出"/>安全退出</button>
      </aside>
      <div class="desk-main">
        <header class="fm-head desk-top">
          <RouterLink v-if="detail" class="sd-link" to="/console/tickets"><DeskIcon name="返回"/>返回工单列表</RouterLink>
          <h1 v-else>{{ title }}</h1>
          <span><i :class="{active:['开放接单','当前繁忙'].includes(board.Settings.Mode)}"/>{{ board.Settings.Mode }}　·　北京时间</span>
        </header>
        <p v-if="err" role="alert">{{ err }}</p><p v-if="notice" role="status">{{ notice }}</p>
        <RouterView :key="route.path"/>
      </div>
    </template>
  </main>
</template>
