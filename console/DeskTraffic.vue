<script setup lang="ts">
import {ref,computed,onMounted,onBeforeUnmount} from 'vue'
import DeskIcon from './DeskIcon.vue'
import { api, when } from '~/utils/support'

const usage:Record<string,string>={'home/build':'建站指南','home/knowledge':'学习中心','home/tools':'开发工具','home/cases':'项目案例','home/support':'技术支持','home/workspace':'我的项目'}
type Report = {
  Usage: Record<string,number>
  Days: {Day:string; Views:number; IPs:number}[]
  Pages: {Path:string; Views:number}[]
  Total:number; Latest:number; Since:string
}
const emit = defineEmits<{expired:[message:string]}>()
const report = ref<Report>()
const loading = ref(false)
const error = ref('')
const updated = ref('')
const peak = computed(() => Math.max(1, ...report.value?.Days.map(d=>d.Views) || []))
const metrics = computed(() => {
  const data = report.value
  if (!data) return []
  return [
    ['访问统计','今日浏览量', data.Days[6].Views],
    ['工单','今日独立 IP', data.Days[6].IPs],
    ['待办','昨日浏览量', data.Days[5].Views],
    ['访问统计','累计浏览量', data.Total]
  ] as const
})
type IPList={Day:string; Items:{IP:string; Latest:number}[]; More:boolean}
const details=ref<IPList>()
const selected=ref('')
const offset=ref(0)
const detailError=ref('')
let request=0
function hide(){
  request++
  selected.value=''
  details.value=undefined
  detailError.value=''
}
async function show(day:string,start=0){
  const seq=++request
  if(day!==selected.value || start!==offset.value)details.value=undefined
  selected.value=day
  offset.value=start
  detailError.value=''
  try{
    const data=await api<IPList>('admin/ips',{Day:day,Offset:start})
    if(seq===request)details.value=data
  }catch(e:any){
    if(seq!==request)return
    details.value=undefined
    if(e.status===403)emit('expired',e.message)
    else detailError.value=e.message
  }
}
let timer:number
async function refresh() {
  if (loading.value || document.hidden) return
  loading.value = true
  try {
    report.value = await api<Report>('admin/traffic')
    if(selected.value){
      if(report.value.Days.some(d=>d.Day===selected.value))void show(selected.value,offset.value)
      else hide()
    }
    updated.value = new Date().toLocaleTimeString('zh-CN',{hour12:false,timeZone:'Asia/Shanghai'})
    error.value = ''
  } catch (e:any) {
    if (e.status === 403) emit('expired', e.message)
    else error.value = '更新失败，将在 30 秒后重试。'
  } finally { loading.value = false }
}
onMounted(() => {
  refresh()
  timer = window.setInterval(refresh, 30000)
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  hide()
  window.clearInterval(timer)
  document.removeEventListener('visibilitychange', refresh)
})
</script>
<template>
  <section class="traffic">
    <div class="fm-head">
      <p role="status">{{ error || (updated ? '每 30 秒自动更新 · '+updated : '正在读取访问统计') }}</p>
      <button class="sd-link" :disabled="loading" @click="refresh">刷新统计</button>
    </div>
    <template v-if="report">
      <div class="desk-metrics">
        <div v-for="[icon,name,value] in metrics" :key="name">
          <DeskIcon :name="icon"/><span>{{ name }}</span><strong>{{ value.toLocaleString('zh-CN') }}</strong>
        </div>
      </div>
      <section class="desk-queue visitors">
        <div class="fm-head">
          <span>独立 IP · 北京时间每日去重，明细保留 7 天</span>
          <button class="sd-link" :aria-expanded="!!selected" @click="selected?hide():show(report.Days[6].Day)">{{ selected?'收起明细':'查看 IP 明细' }}</button>
        </div>
        <template v-if="selected">
          <div class="fm-head">
            <select aria-label="访问日期" v-model="selected" @change="details=undefined;show(selected)">
              <option v-for="day in [...report.Days].reverse()" :key="day.Day" :value="day.Day">{{ day.Day }} · {{ day.IPs }} 个 IP</option>
            </select>
            <span>最后访问时间</span>
          </div>
          <p v-if="!details" role="status">{{ detailError || '正在加载明细…' }}</p>
          <template v-else>
            <p v-if="!details.Items.length">当天暂无 IP 明细</p>
            <div v-for="entry in details.Items" :key="entry.IP" class="rank">
              <code>{{ entry.IP }}</code><time>{{ when(entry.Latest) }}</time>
            </div>
            <div v-if="offset || details.More" class="fm-head">
              <button class="sd-link" :disabled="!offset" @click="show(selected,offset-50)">上一页</button>
              <span>第 {{ offset/50+1 }} 页</span>
              <button class="sd-link" :disabled="!details.More" @click="show(selected,offset+50)">下一页</button>
            </div>
          </template>
        </template>
      </section>
      <div class="traffic-grid">
        <section class="desk-queue">
          <h2>近 7 天浏览量</h2>
          <div class="bars">
            <div v-for="d in report.Days" :key="d.Day">
              <strong>{{ d.Views }}</strong>
              <i :style="{height: 150*d.Views/peak+'px'}"></i>
              <time :datetime="d.Day">{{ d.Day.slice(5).replace('-','/') }}</time>
            </div>
          </div>
          <p>{{ report.Latest ? '最近访问　'+when(report.Latest) : '尚未收到访问记录' }}</p>
        </section>
        <section class="desk-queue">
          <h2>热门页面 · 近 7 天</h2>
          <p v-if="!report.Pages.length">有访问后，这里会显示浏览量最高的 10 个页面。</p>
          <div class="rank" v-for="item in report.Pages" :key="item.Path">
            <span>{{ item.Path==='/'?'首页':item.Path }}</span><strong>{{ item.Views }} 次</strong>
          </div>
        </section>
      </div>
      <div v-if="report.Usage" class="traffic-grid">
       <section class="desk-queue">
        <h2>首页目标卡片点击 · 近 7 天</h2>
        <div class="rank" v-for="(label,key) in usage" :key="key"><span>{{ label }}</span><strong>{{ report.Usage[key]||0 }} 次</strong></div>
       </section>
       <section class="desk-queue">
        <h2>功能使用 · 近 7 天</h2>
        <div class="rank" v-for="(label,key) in {project:'创建项目','empty-search':'搜索无结果',created:'提交工单',requested:'申请加急或专业支持'}" :key="key"><span>{{ label }}</span><strong>{{ report.Usage[key]||0 }} 次</strong></div>
       </section>
      </div>
      <p v-if="report.Since">首条访问记录于 {{ report.Since }}。此前的日期没有统计数据。</p>
      <p>打开、刷新或切换前台页面计一次浏览。同一 IP 跨页面只计一次，共用网络的多人可能计为一个 IP。</p>
    </template>
  </section>
</template>
<style scoped lang="scss">
.traffic {
  .fm-head {margin-bottom:16px}
  p,time {font-size:13px;color:var(--text-soft)}
  .visitors {margin-bottom:18px;font-size:14px}
  .visitors .fm-head {padding:12px 20px;margin:0;gap:10px;flex-wrap:wrap}
  .visitors code {overflow-wrap:anywhere}
  .visitors select {background:transparent;color:inherit;border:1px solid var(--line);border-radius:8px;padding:6px}
  .traffic-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px; margin-bottom:18px; }
  .desk-queue p {padding:16px 20px}
  .bars {display:grid; grid-template-columns:repeat(7,1fr); padding:0 10px; align-items:end; height:220px; border-bottom:1px solid var(--line)}
  .bars div {display:grid; justify-items:center; gap:8px; padding-bottom:14px}
  .bars i {background:#a7a1f4; border-radius:5px 5px 0 0; width:55%; max-width:36px}
  .bars div:last-child i {background:var(--accent)}
  .rank {padding:13px 20px; border-top:1px solid var(--line); display:grid; grid-template-columns:minmax(0,1fr) auto; gap:12px}
  @media(max-width:900px){.traffic-grid {grid-template-columns:minmax(0,1fr)}}
  @media(max-width:480px){time {font-size:11px}}
}
</style>
