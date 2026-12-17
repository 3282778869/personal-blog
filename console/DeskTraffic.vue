<script setup lang="ts">
import {ref,computed,onMounted,onBeforeUnmount} from 'vue'
import DeskIcon from './DeskIcon.vue'
import { api, when } from '~/utils/support'

const usage:Record<string,string>={'home/build':'建站指南','home/knowledge':'学习中心','home/tools':'开发工具','home/cases':'项目案例','home/support':'技术支持','home/workspace':'我的项目'}
type Report = {
  Usage: Record<string,number>
  Days: {Day:string; Views:number; Browsers:number}[]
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
    ['工单','今日访客估算', data.Days[6].Browsers],
    ['待办','昨日浏览量', data.Days[5].Views],
    ['访问统计','累计浏览量', data.Total]
  ] as const
})
let timer:number
async function refresh() {
  if (loading.value || document.hidden) return
  loading.value = true
  try {
    report.value = await api<Report>('admin/traffic')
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
      <p>打开、刷新或切换前台页面计一次浏览。访客按同一浏览器、同一域名每天估算一次，包含自己的访问。清除存储、跨设备或自动化访问会影响结果。</p>
    </template>
  </section>
</template>
<style scoped lang="scss">
.traffic {
  .fm-head {margin-bottom:16px}
  p,time {font-size:13px;color:var(--text-soft)}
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
