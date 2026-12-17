<script setup lang="ts">
import {kinds,stages,tools} from '~/data/studio'
import {api,when,money,downloadText,type Settings,type Submission,type Ticket} from '~/utils/support'
useSeoMeta({robots:'noindex,nofollow'})
const route=useRoute()
const router=useRouter()
const {state,ready}=useProjects()
const options=ref<Settings>()
const page=ref(route.path==='/support/new'?'new':'lookup')
const receipt=useState<{id:string;key:string;ticket:Ticket}|null>('support-receipt',()=>null)
const busy=ref(false), error=ref(''), selected=ref(''), share=ref(false), consent=ref(false)
const code=ref(''), pending=ref(''), saved=ref(''), ticket=ref<Ticket>()
const form=reactive<Submission>({Alias:'',Kind:'',Stage:'',Tool:'',Category:'其他',Title:'',Problem:'',Expected:'',Stack:'',Tried:'',Contact:'',Consent:'support-1',Done:[]})
const requiredFields = [
  {field:'Title',label:'标题',min:5,max:80},
  {field:'Problem',label:'问题描述',min:10,max:2000},
  {field:'Expected',label:'预期结果',min:2,max:500}
] as const
const checked=ref(false)
const problems=computed(()=>{
  const messages: Record<string,string>={}
  for(const {field,label,min,max} of requiredFields) {
    const n=Array.from(form[field].trim()).length
    if(n<min||n>max) messages[field]=label+'需填写 '+min+'–'+max+' 个字，当前 '+n+' 个字（不计首尾空格）'
  }
  return messages
})
function preview(){
  checked.value=true
  const field=Object.keys(problems.value)[0]
  if(field){document.getElementById('support-'+field)?.focus();return}
  show('preview')
}
const recordKey='fm:tickets:1'
type RecordLink={id:string; project:string; state:string; updated:number}
const records=ref<RecordLink[]>([])
const project=computed(()=>state.value.list.find(x=>x.localId===selected.value))
function choose(){
  share.value=false
  form.Alias=''
  form.Kind=project.value?.kind || ''
  form.Stage=stages.slice(project.value?.start).find(s=>!project.value?.done.includes(s.id))?.id||''
  if(!project.value)form.Stage=''
}
const submission=computed(()=>({...form,Done:share.value&&project.value?[...project.value.done]:[]}))
const stage=computed(()=>stages.find(s=>s.id===form.Stage))
function remember(t:Ticket){
  ticket.value=t
  const prev=records.value.find(x=>x.id===t.ID)
  records.value=[{id:t.ID,project:prev?.project || (page.value==='preview'?selected.value:''),state:t.State,updated:t.Updated},...records.value.filter(x=>x.id!==t.ID)].slice(0,50)
  try{localStorage.setItem(recordKey,JSON.stringify(records.value))}catch{}
}
function show(p:string){
  page.value=p;error.value='';consent.value=false
  window.scrollTo({top:0,behavior:'instant'})
}
async function config(){
  try{options.value=await api<Settings>('options')}catch(e:any){error.value=e.message}
}
onMounted(()=>onNuxtReady(async()=>{
  try{
    const list=JSON.parse(localStorage.getItem(recordKey)||'[]')
    if(Array.isArray(list))records.value=list.filter(x=>typeof x?.id==='string')
  }catch{}
  if(route.query.from==='workspace'){
    selected.value=state.value.list[state.value.active]?.localId||''
    choose()
  }
  form.Tool=tools.find(x=>x.id===route.query.tool)?.id||''
  if(form.Tool)form.Category='工具'
  if(stages.some(x=>x.id===route.query.stage))form.Stage=String(route.query.stage)
  const id=String(route.params.id||'')
  if(id){
    const token=receipt.value
    receipt.value=null
    if(/^FM-[A-F0-9]{14}$/.test(id)){
      if(token?.id===id){
        remember(token.ticket)
        saved.value=token.key
        show('ticket')
      }else await send('view',id)
    }else error.value='工单编号无效，请使用私密查询码。'
  }else if(location.hash){
    const key=location.hash.slice(1)
    await router.replace({path:'/support/tickets',hash:''})
    if(/^[a-f0-9]{64}$/.test(key)){code.value=key;await send('access')}
  }
  await config()
}))
async function send(cmd:string,id=''){
  if(busy.value)return
  if(cmd==='create'){
    if(!consent.value){error.value='请先确认并同意发送工单信息';return}
    if(Object.keys(problems.value).length){show('new');preview();return}
  }
  busy.value=true;error.value=''
  try{
    if(cmd==='create'&&!pending.value)pending.value=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','')
    const t=await api<Ticket>(cmd,cmd==='create'?{Key:pending.value,Form:submission.value}:cmd==='access'?{Key:code.value.trim()}:{ID:id})
    if(!t?.ID || !t.Form || !t.Created)throw new Error('未收到有效工单确认，请保留此页并重试。')
    remember(t)
    if(cmd==='create')receipt.value={id:t.ID,key:pending.value,ticket:t}
    code.value='';pending.value=''
    const target='/support/tickets/'+t.ID
    if(route.path===target)show('ticket')
    else await router.replace(target)
  }catch(e:any){
    error.value=e.message
    if(cmd==='create'){
      if(e.status>=400 && e.status<500 && e.status!==409)pending.value=''
      else error.value+=' 尚未确认提交结果，请勿关闭页面。直接再次提交可核对原请求，不会重复建单。'
      await nextTick()
      document.getElementById('submit-error')?.focus()
    }
  }finally{busy.value=false}
}
async function leave(){
  try{await api('logout');ticket.value=undefined;saved.value='';await router.replace('/support/tickets')}
  catch(e:any){error.value=e.message}
}
function saveKey(){
  downloadText(ticket.value!.ID+'-私密查询凭据',ticket.value!.ID+'\n请勿转发。持有此链接即可查看并操作工单。\n'+location.origin+'/support#'+saved.value+'\n查询码\n'+saved.value)
}
</script>
<template>
  <StudioPage label="肥猫技术支持" :title="page==='ticket'?(saved?'提交成功':'工单详情'):page==='preview'?'核对发送内容':page==='lookup'?'我的工单':'提交技术问题'" intro="先免费提交，凭私密查询码查看人工回复。普通支持按顺序处理，不承诺固定时限。">
    <div class="fm-row" v-if="!['preview','ticket'].includes(page)">
      <NuxtLink to="/support/new" class="fm-link">提交问题</NuxtLink>
      <NuxtLink to="/support/tickets" class="fm-link">我的工单</NuxtLink>
      <NuxtLink to="/support/pricing" class="fm-link">服务与价格</NuxtLink>
    </div>
    <div v-if="page==='new'&&options" class="sd-layout">
      <form v-if="['开放接单','当前繁忙'].includes(options.Mode)" class="fm-panel" novalidate @submit.prevent="preview">
        <h3>01　项目背景</h3>
        <label v-if="ready&&state.list.length">关联本机项目（仅本机可见）<select v-model="selected" @change="choose"><option value="">独立咨询</option><option v-for="(p,i) in state.list" :key="p.localId" :value="p.localId">{{ i+1 }} · {{ p.name }}</option></select></label>
        <div class="sd-pair">
          <label>项目类型<select v-model="form.Kind"><option value="">暂不提供</option><option v-for="k in kinds" :key="k">{{ k }}</option></select></label>
          <label>当前阶段<select v-model="form.Stage"><option value="">暂不提供</option><option v-for="s in stages" :key="s.id" :value="s.id">{{ s.name }}</option></select></label>
        </div>
        <label v-if="form.Tool">相关工具<select v-model="form.Tool"><option value="">暂不提供</option><option v-for="t in tools" :key="t.id" :value="t.id">{{ t.name }}</option></select></label>
        <label>项目别名（选填）<input v-model.trim="form.Alias" maxlength="60" placeholder="真实项目名不会自动发送"></label>
        <label class="fm-check" v-if="project?.done.length"><input type="checkbox" v-model="share">附上已完成的 {{ project.done.length }} 个阶段</label>
        <h3>02　遇到了什么问题？</h3>
        <label>分类<select v-model="form.Category"><option v-for="c in ['需求','AI 编程','构建','部署','域名','工具','其他']" :key="c">{{ c }}</option></select></label>
        <label>标题<input id="support-Title" :aria-invalid="checked && !!problems.Title" aria-describedby="hint-Title" required v-model.trim="form.Title" minlength="5" maxlength="80" placeholder="例如，刷新文章详情页时出现 404"></label>
        <span id="hint-Title" :role="checked&&problems.Title?'alert':undefined">{{ checked && problems.Title || '至少 5 个字，不计首尾空格' }}</span>
        <label>问题描述<textarea id="support-Problem" :aria-invalid="checked && !!problems.Problem" aria-describedby="hint-Problem" required v-model.trim="form.Problem" rows="4" minlength="10" maxlength="2000" placeholder="描述操作步骤和实际结果，至少 10 字"/></label>
        <span id="hint-Problem" :role="checked&&problems.Problem?'alert':undefined">{{ checked && problems.Problem || '至少 10 个字，不计首尾空格' }}</span>
        <label>预期结果<input id="support-Expected" :aria-invalid="checked && !!problems.Expected" aria-describedby="hint-Expected" required v-model.trim="form.Expected" minlength="2" maxlength="500"></label>
        <span id="hint-Expected" :role="checked&&problems.Expected?'alert':undefined">{{ checked && problems.Expected || '至少 2 个字，不计首尾空格' }}</span>
        <label>技术栈（选填）<input v-model.trim="form.Stack" maxlength="200"></label>
        <label>已尝试的方法与脱敏报错（选填）<textarea rows="3" v-model.trim="form.Tried" maxlength="2000"/></label>
        <label>邮箱或微信（选填，仅用于本单沟通）<input v-model.trim="form.Contact" maxlength="100"></label>
        <p>请勿提交密码、验证码、密钥、完整配置或源码。项目备注不会上传。</p>
        <button class="fm-btn">预览发送内容 →</button>
      </form>
      <div v-else class="fm-panel"><h3>暂不接受新工单</h3><NuxtLink to="/knowledge" class="fm-link">先查阅学习中心 →</NuxtLink></div>
      <aside class="fm-panel">
        <small>当前状态 · {{ options.Mode }}</small><p>{{ options.Notice }}</p>
        <h3>普通支持 · 免费</h3><p>提交后可查看服务选项。申请不会自动扣款，无需支付即可等待回复。</p>
        <strong>加急处理　{{ money(options.Fast) }}</strong><strong>专业支持　{{ money(options.Pro) }}</strong>
        <NuxtLink v-if="stage" class="fm-link" :to="'/build/'+stage.id" target="_blank">参考 · {{ stage.name }} ↗</NuxtLink>
        <NuxtLink class="fm-link" to="/search" target="_blank">全站搜索 ↗</NuxtLink>
      </aside>
    </div>
    <section v-if="page==='preview'" class="fm-panel">
      <h2>{{ form.Title }}</h2><SupportSnapshot :form="submission"/>
      <p>肥猫仅为本次咨询保存以上内容、提交时间与确认记录，供站长处理。联系信息将在结案后 30 天内清理，工单正文在结案后 90 天内清理，争议及需保留的交易凭证另行处理。可通过工单或站点联系邮箱申请查询、更正、删除。</p>
      <label class="fm-check"><input type="checkbox" v-model="consent">我确认内容已脱敏，同意发送以上工单信息。</label>
      <p v-if="error" role="alert" id="submit-error" tabindex="-1">{{ error }}</p>
      <div class="fm-row"><button class="fm-btn" :disabled="busy||!consent" @click="send('create')">{{ busy ? '正在提交…' : '免费提交' }}</button><button class="fm-btn alt" :disabled="busy" @click="show('new')">返回修改</button></div>

    </section>
    <section v-if="page==='lookup'" class="fm-panel">
      <form @submit.prevent="send('access')"><label>私密查询码<input type="password" autocomplete="off" required maxlength="64" v-model.trim="code" placeholder="输入保存的 64 位查询码"></label><br><button class="fm-btn" :disabled="busy">查看工单</button></form>
      <h3>本机支持记录</h3><p>本机仅保存最近查看的编号与当时状态。会话到期或切换设备请使用私密查询码。</p>
      <p v-if="!records.length">暂无本机记录。</p>
      <button v-for="item in records" :key="item.id" class="fm-btn alt" @click="send('view',item.id)">{{ item.id }} · {{ state.list.find(p=>p.localId===item.project)?.name }} {{ item.state }} · {{ when(item.updated) }}</button>
    </section>
    <template v-if="page==='ticket'&&ticket">
      <section v-if="saved" class="fm-panel sd-banner">
        <h3>请先保存私密查询码</h3><strong>{{ ticket.ID }}</strong>
        <code>{{ saved }}</code><p>任何持码人都能操作此工单，请勿转发。离开后不再显示，遗失且无法证明身份时无法找回。本页会自动显示新回复。</p>
        <button class="fm-btn" @click="saveKey">保存查询凭据</button>
      </section>
      <SupportThread :ticket="ticket" :options="options" @update="remember" />
      <div class="fm-row"><button class="sd-link" @click="leave">退出查单</button><NuxtLink to="/workspace" class="fm-link">返回我的项目</NuxtLink></div>
    </template>
    <p role="alert" v-if="error && page!=='preview'">{{ error }}</p>
  </StudioPage>
</template>
