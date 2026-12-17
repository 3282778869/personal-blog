<script setup lang="ts">
import {useDesk} from '~/console/desk'
const {settings,fast,pro,until,busy,save}=useDesk()
</script>
<template>
<form v-if="settings" class="desk-config" @submit.prevent="save">
  <fieldset class="fm-panel" :disabled="busy"><h2>接单与容量</h2>
  <label>接单模式<select v-model="settings.Mode"><option v-for="s in ['开放接单','当前繁忙','休息中','暂停接单']" :key="s">{{ s }}</option></select></label>
  <p>开放接单可接受限时付费申请，当前繁忙只收普通单。休息与暂停均保留历史查询。过期后停止新付费申请。</p>
  <label>付费申请截止（北京时间，最长 31 天）<input type="datetime-local" v-model="until" :required="settings.Mode==='开放接单'"></label>
  <div class="sd-pair"><label>每周新工单上限<input type="number" min="1" max="500" required v-model.number="settings.Weekly"></label><label>每日交付上限<input type="number" min="1" max="50" required v-model.number="settings.Daily"></label></div>
  </fieldset>
  <fieldset class="fm-panel" :disabled="busy"><h2>服务定价与说明</h2>
  <div class="sd-pair"><label>加急（元）<input type="number" step="0.01" min="0.01" required v-model.number="fast"></label><label>专业（元）<input type="number" step="0.01" min="0.01" required v-model.number="pro"></label></div>
  <label>首页提示<textarea v-model="settings.Notice" maxlength="400"/></label>
  <label>服务条款（会随报价公开）<textarea rows="6" v-model="settings.Terms" maxlength="2000" placeholder="提供方、联系渠道、服务与费用、预约、违约及退款约定"/></label>
  <label class="fm-check"><input type="checkbox" v-model="settings.Billing">已核实经营、收款与退款条件，启用人工报价</label>
  <p>未勾选时只登记意向，不开放付款。勾选后也需人工核实到账、原渠道退款。请勿录入密码或收款密钥。</p>
  </fieldset>
  <button class="fm-btn" :disabled="busy">保存设置</button>
</form>
</template>
