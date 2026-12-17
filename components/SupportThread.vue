<script setup lang="ts">
import {ref,computed,nextTick,onMounted,onBeforeUnmount} from 'vue'
import SupportSnapshot from './SupportSnapshot.vue'
import {api,when,money,iso,expired,downloadText,activeRefund,openOrder,type Settings,type Ticket} from '~/utils/support'
const props=defineProps<{ticket:Ticket;options?:Settings;admin?:boolean}>()
const emit=defineEmits<{update:[t:Ticket]}>()
const o=computed(()=>props.ticket.Orders?.at(-1))
const closed=computed(()=>['已解决','已撤回','已归档'].includes(props.ticket.State))
const busy=ref(false),error=ref(''),text=ref(''),action=ref(''),reference=ref(''),paid=ref(''),due=ref(''),expires=ref(''),amount=ref(0)
const endpoint=computed(()=>props.admin?'admin/':'')
const available=computed(()=>props.options?.Mode==='开放接单'&&!expired(props.options.Until))
const finance=computed(()=>['确认到账','确认退款'].includes(action.value))
const controls=computed(()=>{
 const t=props.ticket,a=props.admin,order=o.value
 const buttons:string[]=[]
 if(t.State==='已清理')return buttons
 if(closed.value)buttons.push('重开')
 else if(a){
  buttons.push('受理','补问','回复')
  if(!openOrder(order))buttons.push('归档')
 }else{
  buttons.push('补充')
  if(!openOrder(order))buttons.push('已解决')
  if(t.State==='待受理'&&!openOrder(order))buttons.push('撤回')
 }
 if(a)buttons.push('备注')
 if(!order)return buttons
 const s=order.Status
 if(a){
  if(s==='待评估'&&props.options?.Billing&&available.value)buttons.push('报价')
  if(['待评估','待确认'].includes(s))buttons.push('拒绝申请')
  if(['待付款','待核款'].includes(s))buttons.push('确认到账','核实未收款取消')
  if(s==='已收款'&&!activeRefund(order))buttons.push('交付')
  if(order.RefundStatus==='待审核'){
    buttons.push('审核退款')
    if(s!=='异常款')buttons.push('拒绝退款')
  }
  if(['退款中','退款异常'].includes(order.RefundStatus))buttons.push('确认退款')
  if(order.RefundStatus==='退款中')buttons.push('退款异常')
 }else{
  if(s==='待确认'&&!expired(order.Expires)&&props.options?.Billing)buttons.push('同意报价')
  if(['待评估','待确认'].includes(s))buttons.push('取消申请')
  if(s==='待付款')buttons.push('报告付款')
  if(order.Received>order.Refunded&&!activeRefund(order))buttons.push('申请退款')
 }
 return buttons
})
const quick=computed(()=>['回复','补问','备注','补充'].filter(op=>controls.value.includes(op)))
const more=computed(()=>controls.value.filter(op=>!quick.value.includes(op)))
const drafts=new Map<string,string>()
const status=ref(''),syncError=ref(''),expiredSession=ref(false)
const historyBox=ref<HTMLElement>(),unread=ref(false)
const confirmed=ref(false)
let timer:number,disposed=false,polling=false,sequence=0
function select(name:string){
 if(busy.value||action.value===name)return
 drafts.set(action.value,text.value)
 action.value=name;error.value='';status.value='';confirmed.value=false
 text.value=drafts.get(name)||''
 reference.value='';paid.value='';due.value='';expires.value=''
 amount.value=((name==='确认到账'?o.value?.Price:name==='确认退款'?o.value?.Pending:(o.value?.Received||0)-(o.value?.Refunded||0))||0)/100
}
const primary=()=>quick.value[0]||more.value[0]||''
select(primary())
const conversation=computed(()=>{
 const t=props.ticket
 const initial=t.Form.Problem?[{From:'用户',At:t.Created,Text:t.Form.Problem}]:[]
 return [...initial,...(t.Messages||[])].map((m,i)=>{
  const kind=i>=initial.length?m.Text.match(/^(回复|补问|补充)　/)?.[1]:''
  const mine=m.From===(props.admin?'肥猫':'用户')
  return {...m,mine,kind,body:kind?m.Text.slice(kind.length+1):m.Text}
 })
})
function atBottom(){
 const el=historyBox.value
 return !el||el.scrollHeight-el.clientHeight-el.scrollTop<=12
}
let pinned=true
let resize:ResizeObserver|undefined
function onScroll(){
 pinned=atBottom()
 if(pinned)unread.value=false
}
function latest(){
 pinned=true
 if(historyBox.value)historyBox.value.scrollTop=historyBox.value.scrollHeight
 unread.value=false
}
async function sync(manual=false){
 if(disposed||busy.value||polling||(!manual&&(document.hidden||expiredSession.value)))return
 const before=props.ticket,seq=sequence
 polling=true
 try{
  const data=await api<Ticket|{Unchanged:true}>(endpoint.value+'view',{ID:before.ID,Version:before.Version})
  if(disposed||seq!==sequence||before!==props.ticket)return
  syncError.value='';expiredSession.value=false
  if('Unchanged' in data||data.Version<=before.Version){
   if(manual)status.value='已是最新'
   return
  }
  const count=(data.Messages?.length||0)-(before.Messages?.length||0)
  const follow=atBottom()
  confirmed.value=false
  emit('update',data)
  await nextTick()
  if(!controls.value.includes(action.value))select(primary())
  if(count>0){
   if(follow)latest()
   else unread.value=true
  }
  status.value=count>0?'收到新消息':'工单已更新'
 }catch(e:any){
  if(disposed||seq!==sequence)return
  expiredSession.value=e.status===403
  syncError.value=expiredSession.value?e.message:'同步失败，稍后自动重试'
 }finally{polling=false}
}
function visible(){if(!document.hidden)void sync()}
onMounted(()=>{
 latest()
 resize=new ResizeObserver(()=>{if(pinned)latest()})
 if(historyBox.value)resize.observe(historyBox.value)
 timer=window.setInterval(visible,5000)
 document.addEventListener('visibilitychange',visible)
})
onBeforeUnmount(()=>{
 disposed=true
 resize?.disconnect()
 window.clearInterval(timer)
 document.removeEventListener('visibilitychange',visible)
})
async function run(apply=false){
 if(busy.value)return
 busy.value=true;sequence++;error.value='';status.value=''
 const op=apply?'申请':action.value
 try{
  const payload={ID:props.ticket.ID,Version:props.ticket.Version,Action:op,Level:apply?tier.value:'',Text:apply?applicationText.value:text.value,Amount:apply?price.value:Math.round(amount.value*100),Reference:apply?'':reference.value,Paid:!apply&&paid.value?Date.parse(iso(paid.value))/1000:0,Due:apply?'':iso(due.value),Expires:apply?'':iso(expires.value)}
  const updated=await api<Ticket>(endpoint.value+'action',payload)
  if(disposed)return
  emit('update',updated)
  await nextTick()
  confirmed.value=false;busy.value=false
  if(apply){
   applicationText.value=''
   application.value?.close()
  }else{
   text.value=''
   select(primary())
  }
  latest()
  status.value=op==='备注'?'内部备注已保存':op==='回复'?'回复已发送':op+'成功'
 }catch(e:any){error.value=e.message;confirmed.value=false}
 finally{busy.value=false}
}
const tier=ref(''),price=ref(0),applicationText=ref('')
const application=ref<HTMLDialogElement>()
function applyFor(name:string,cents:number){
 if(busy.value)return
 tier.value=name;price.value=cents;error.value=''
 application.value?.showModal()
}
function cancelApplication(){
 application.value?.close()
 error.value=''
}
function exportRecord(){
 const t=props.ticket
 downloadText(t.ID,[t.ID,t.Form.Title,t.Form.Problem,t.Form.Expected,...(t.Messages||[]).map(m=>when(m.At)+' '+m.From+' '+m.Text),...(t.Orders||[]).map(x=>[x.Level,money(x.Price),x.Status,x.Scope,x.Terms,when(x.Due),money(x.Received),money(x.Refunded)].join(' · '))].join('\n\n'))
}
</script>
<template>
  <div class="sd-layout sd-thread">
    <section class="fm-panel sd-chat">
      <header class="sd-chat-head">
        <div class="fm-head"><small>{{ ticket.ID }}</small><span class="sd-state">{{ ticket.State }}</span></div>
        <h2>{{ ticket.Form.Title }}</h2>
        <div class="fm-head sd-live">
          <span role="status">{{ syncError || status || '自动同步中' }}</span>
          <button class="sd-link" @click="sync(true)">刷新进度</button>
        </div>
      </header>
      <div class="sd-scroll">
        <div ref="historyBox" class="sd-history" tabindex="0" role="log" aria-label="工单对话，最新消息在下方" @scroll="onScroll">
          <article v-for="(m,i) in conversation" :key="i" class="sd-bubble" :class="{mine:m.mine}">
            <span aria-hidden="true" class="sd-avatar">{{ m.From==='肥猫'?'猫':'客' }}</span>
            <div>
              <small>{{ m.mine?'我':m.From==='肥猫'?'肥猫':'客户' }}　{{ m.kind }}　{{ when(m.At) }}</small>
              <p>{{ m.body }}</p>
            </div>
          </article>
        </div>
        <button v-if="unread" class="sd-unread" @click="latest">查看最新消息 ↓</button>
      </div>
      <div v-if="controls.length" class="sd-actions">
        <button v-for="op in quick" :key="op" :aria-pressed="op===action" :disabled="busy" @click="select(op)">{{ op }}</button>
        <select v-if="more.length" aria-label="其他操作" :disabled="busy" :value="more.includes(action)?action:''" @change="select(($event.target as HTMLSelectElement).value)">
          <option disabled value="">其他操作</option>
          <option v-for="op in more" :key="op">{{ op }}</option>
        </select>
      </div>
      <form v-if="action" class="sd-stack" :class="{private:action==='备注'}" @submit.prevent="run()">

        <p v-if="action==='同意报价'">我已阅读上方服务范围、时间、金额、退款及履约条款，同意该确认单。</p>
        <p v-if="action==='报告付款'">仅通知站长核对，不能代替真实付款。请勿上传付款凭据或账号。</p>
        <template v-if="action==='报价'">
          <label>付款截止（北京时间）<input v-model="expires" type="datetime-local" required></label>
          <label>答复截止 / 预约时间（北京时间）<input v-model="due" type="datetime-local" required></label>
          <p>按申请时锁定价格与以下条款报价。{{ options?.Terms }}</p>
        </template>
        <template v-if="finance">
          <label>渠道与唯一交易号（不公开）<input required v-model.trim="reference" maxlength="120"></label>
          <label>实际交易时间（北京时间）<input type="datetime-local" step="1" required v-model="paid"></label>
          <p>须先在真实渠道完成核验。此操作只登记账款，不会自动收款或退款。</p>
        </template>
        <label v-if="finance||action==='审核退款'">核对金额（元）<input type="number" required step="0.01" min="0.01" v-model.number="amount"></label>
        <label class="sd-editor">{{ action==='报价'?'本单范围与交付约定':action==='交付'?'实际用时、已验证结果与遗留问题':action==='备注'?'内部备注 · 仅站长可见':action+' · 双方可见' }}
          <textarea v-model="text" :disabled="busy" rows="3" maxlength="3000" :required="quick.includes(action)" :placeholder="action==='备注'?'记录内部处理情况，客户看不到此内容':'请勿发送密码、密钥或查询码'"/></label>
        <div class="fm-head sd-send">
          <label class="fm-check" v-if="admin||action==='同意报价'"><input v-model="confirmed" required type="checkbox">已核对内容和可见范围</label>
          <small v-else>{{ text.length }} / 3000</small>
          <button class="fm-btn" :disabled="busy">{{ action==='回复'?'发送回复':action==='备注'?'保存备注':'确认'+action }}</button>
        </div>
      </form>
      <p role="alert" v-if="error">{{ error }}</p>
      <a v-if="expiredSession" class="sd-link" :href="admin?'':'/support/tickets'">{{ admin?'重新登录':'用私密查询码重新查单' }}</a>
    </section>
    <aside class="fm-panel sd-info">
      <h3>工单资料</h3>
      <small>提交于 {{ when(ticket.Created) }} · 北京时间</small>
      <SupportSnapshot :form="ticket.Form" />
      <button class="sd-link" @click="exportRecord">导出公开对话与服务确认单 ↓</button>
      <template v-if="admin&&ticket.Notes?.length"><h3>内部备注 · 仅站长可见</h3>
        <article v-for="(m,i) in ticket.Notes" :key="i" class="sd-msg internal"><small>{{ when(m.At) }}</small><p>{{ m.Text }}</p></article>
      </template>
      <template v-if="!admin&&!closed&&!openOrder(o)&&(!o||o.Received===o.Refunded)&&options">
        <h3>需要更多帮助？</h3><p>普通支持免费。以下服务自愿申请，提交申请不会扣款。先由肥猫确认时间和范围。</p>
        <div class="sd-msg"><strong>加急处理 · {{ money(options.Fast) }} / 次</strong><p>一个问题，优先书面诊断、排查步骤和一次追问，不保证修复。</p>
          <button class="fm-btn" :disabled="!available" @click="applyFor('加急处理',options.Fast)">申请加急</button></div>
        <div class="sd-msg staff"><strong>专业支持 · {{ money(options.Pro) }} / 次</strong><p>预约一次一对一排查，最多 60 分钟，含书面摘要。不含整站开发。</p>
          <button class="fm-btn" :disabled="!available" @click="applyFor('专业支持',options.Pro)">申请专业支持</button></div>
        <p v-if="!available">付费申请暂未开放，普通工单不受影响。</p>
        <p v-else-if="!options.Billing">当前只接受意向申请，未开放付款，请勿转账。</p>
        <strong>继续免费等待，无需额外操作。</strong>
      </template>
      <section class="sd-msg" v-for="(item,i) in ticket.Orders" :key="i">
        <small>服务申请 {{ i+1 }} · {{ item.Status }}</small>
        <h3>{{ item.Level }} · {{ money(item.Price) }}</h3>
        <p v-if="item.Scope">{{ item.Scope }}</p>
        <p v-if="item.Due">{{ item.Level==='专业支持'?'预约':'答复截止' }} · {{ when(item.Due) }}（北京时间）</p>
        <p v-if="item.Expires">报价有效至 {{ when(item.Expires) }}</p>
        <p v-if="item.Terms">{{ item.Terms }}</p>
        <p v-if="item.Status==='待付款'">请按已确认的服务约定联系肥猫，核对后再付款。过期请勿支付。</p>
        <p v-if="item.Received">实收 {{ money(item.Received) }} · {{ when(item.Paid) }}</p>
        <p v-if="item.Delivered">已交付 {{ when(item.Delivered) }}</p>
        <p v-if="item.RefundStatus">售后 · {{ item.RefundStatus }}　待退 {{ money(item.Pending) }}　已退 {{ money(item.Refunded) }}<br>{{ item.Reason }}</p>
      </section>
      <dialog v-if="!admin" ref="application" class="sd-dialog" @cancel.prevent="cancelApplication">
        <form class="sd-stack" @submit.prevent="run(true)">
          <h3>{{ tier }} · {{ money(price) }}</h3>
          <p>提交后等待肥猫确认服务范围和时间，无需现在付款。</p>
          <label>补充说明（选填）<textarea v-model="applicationText" maxlength="3000" :disabled="busy"/></label>
          <p role="alert" v-if="error">{{ error }}</p>
          <div class="fm-head"><button type="button" class="sd-link" :disabled="busy" @click="cancelApplication">取消</button><button class="fm-btn" :disabled="busy">确认申请</button></div>
        </form>
      </dialog>
    </aside>
  </div>
</template>
