<script setup lang="ts">
import {computed} from 'vue'
import type { Submission } from '~/utils/support'
import { stages,tools } from '~/data/studio'
const props=defineProps<{form:Submission}>()
const stageName=(id:string)=>stages.find(s=>s.id===id)?.name
const rows=computed(()=>{
  const f=props.form
  return [
    ['问题分类',f.Category],['项目别名',f.Alias],['项目类型',f.Kind],['阶段',stageName(f.Stage)],
    ['已完成',f.Done?.map(stageName).join('、')],['工具',tools.find(t=>t.id===f.Tool)?.name],
    ['问题描述',f.Problem],['预期结果',f.Expected],['技术栈',f.Stack],['尝试与报错',f.Tried],['联系方式',f.Contact]
  ].filter(row=>row[1])
})
</script>
<template>
  <dl class="sd-summary"><template v-for="[key,value] in rows" :key="key"><dt>{{ key }}</dt><dd>{{ value }}</dd></template></dl>
</template>
