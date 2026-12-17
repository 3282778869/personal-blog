<script setup lang="ts">
defineProps<{name:string}>()
const paths:Record<string,string>={
 访问统计:'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
 工单:'M3 13 6 4h12l3 9v7H3z M3 13h5l2 3h4l2-3h5',
 服务设置:'M3 7h5m4 0h9M3 17h9m4 0h5 M8 5h4v4H8z M12 15h4v4h-4z',
 操作记录:'M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v5l4 2',
 退出:'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5',
 搜索:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 刷新:'M20 10a8.3 8.3 0 1 0-1 7M20 4v6h-6',
 待办:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 实收:'M3 6h18v13H3z M3 10h18M7 15h3',
 退款:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
 进入:'m9 6 6 6-6 6',
 返回:'M21 12H3m7-7-7 7 7 7'
}
</script>
<template>
  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <template v-if="name==='猫'">
      <path d="M3 12V3l5 3a18 18 0 0 1 8 0l5-3v10q0 8-9 8t-9-9Z" fill="currentColor"/>
      <path d="M8 11v2m8-2v2m-6 3q2 2 4 0" stroke="#292859"/>
    </template>
    <path v-else :d="paths[name]"/>
  </svg>
</template>
